import { Injectable, Logger, NotFoundException } from '@nestjs/common';
import { EnquiryStatus, Prisma } from '@prisma/client';
import { PrismaService } from '../prisma/prisma.service';
import { CreateEnquiryDto } from './dto/create-enquiry.dto';

@Injectable()
export class EnquiriesService {
  private readonly logger = new Logger(EnquiriesService.name);

  constructor(private readonly prisma: PrismaService) {}

  async create(dto: CreateEnquiryDto, ipAddress?: string) {
    const enquiry = await this.prisma.enquiry.create({
      data: {
        name: dto.name,
        phone: dto.phone,
        email: dto.email ? dto.email.toLowerCase().trim() : null,
        location: dto.location || null,
        serviceRequired: dto.serviceRequired || null,
        estimatedArea: dto.estimatedArea || null,
        message: dto.message,
        status: EnquiryStatus.NEW,
      },
    });

    await this.prisma.auditLog.create({
      data: {
        action: 'NEW_ENQUIRY_SUBMITTED',
        entity: 'Enquiry',
        entityId: enquiry.id,
        details: {
          name: enquiry.name,
          phone: enquiry.phone,
          service: enquiry.serviceRequired,
        },
        ipAddress: ipAddress || null,
      },
    });

    this.logger.log(`New enquiry submitted from: ${enquiry.name} (${enquiry.phone})`);

    return {
      message: 'Thank you for your enquiry. Our team will review your project details and contact you promptly.',
      enquiryId: enquiry.id,
    };
  }

  async findAll(params: {
    page?: number;
    limit?: number;
    status?: EnquiryStatus;
    search?: string;
  }) {
    const page = Math.max(Number(params.page) || 1, 1);
    const limit = Math.min(Math.max(Number(params.limit) || 20, 1), 100);
    const skip = (page - 1) * limit;

    const where: Prisma.EnquiryWhereInput = {
      isArchived: false,
    };

    if (params.status) {
      where.status = params.status;
    }

    if (params.search) {
      const s = params.search.trim();
      where.OR = [
        { name: { contains: s, mode: 'insensitive' } },
        { phone: { contains: s } },
        { email: { contains: s, mode: 'insensitive' } },
        { location: { contains: s, mode: 'insensitive' } },
        { serviceRequired: { contains: s, mode: 'insensitive' } },
      ];
    }

    const [total, items] = await Promise.all([
      this.prisma.enquiry.count({ where }),
      this.prisma.enquiry.findMany({
        where,
        skip,
        take: limit,
        orderBy: { createdAt: 'desc' },
        include: {
          notes: {
            take: 1,
            orderBy: { createdAt: 'desc' },
            include: {
              user: {
                select: {
                  id: true,
                  name: true,
                  email: true,
                },
              },
            },
          },
        },
      }),
    ]);

    return {
      items,
      meta: {
        total,
        page,
        limit,
        totalPages: Math.ceil(total / limit),
      },
    };
  }

  async findOne(id: string) {
    const enquiry = await this.prisma.enquiry.findUnique({
      where: { id },
      include: {
        notes: {
          orderBy: { createdAt: 'desc' },
          include: {
            user: {
              select: {
                id: true,
                name: true,
                email: true,
                role: true,
              },
            },
          },
        },
      },
    });

    if (!enquiry || enquiry.isArchived) {
      throw new NotFoundException(`Enquiry with ID '${id}' not found`);
    }

    return enquiry;
  }

  async updateStatus(id: string, status: EnquiryStatus, userId?: string, ipAddress?: string) {
    const existing = await this.findOne(id);

    const updated = await this.prisma.enquiry.update({
      where: { id },
      data: { status },
    });

    await this.prisma.auditLog.create({
      data: {
        userId: userId || null,
        action: 'UPDATE_ENQUIRY_STATUS',
        entity: 'Enquiry',
        entityId: id,
        details: {
          previousStatus: existing.status,
          newStatus: status,
        },
        ipAddress: ipAddress || null,
      },
    });

    return updated;
  }

  async addNote(id: string, noteText: string, userId?: string, ipAddress?: string) {
    await this.findOne(id);

    const note = await this.prisma.enquiryNote.create({
      data: {
        enquiryId: id,
        userId: userId || null,
        note: noteText,
      },
      include: {
        user: {
          select: {
            id: true,
            name: true,
            email: true,
            role: true,
          },
        },
      },
    });

    await this.prisma.auditLog.create({
      data: {
        userId: userId || null,
        action: 'ADD_ENQUIRY_NOTE',
        entity: 'EnquiryNote',
        entityId: note.id,
        details: { enquiryId: id },
        ipAddress: ipAddress || null,
      },
    });

    return note;
  }

  async delete(id: string, userId?: string, ipAddress?: string) {
    await this.findOne(id);

    // Soft delete to preserve audit trail
    await this.prisma.enquiry.update({
      where: { id },
      data: { isArchived: true },
    });

    await this.prisma.auditLog.create({
      data: {
        userId: userId || null,
        action: 'ARCHIVE_ENQUIRY',
        entity: 'Enquiry',
        entityId: id,
        ipAddress: ipAddress || null,
      },
    });

    return { message: 'Enquiry archived successfully' };
  }
}
