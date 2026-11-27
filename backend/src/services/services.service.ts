import { Injectable, NotFoundException, ConflictException } from '@nestjs/common';
import { Prisma } from '@prisma/client';
import { PrismaService } from '../prisma/prisma.service';
import { CreateServiceDto } from './dto/create-service.dto';
import { UpdateServiceDto } from './dto/update-service.dto';

@Injectable()
export class ServicesService {
  constructor(private readonly prisma: PrismaService) {}

  private slugify(text: string): string {
    return text
      .toLowerCase()
      .trim()
      .replace(/[^\w\s-]/g, '')
      .replace(/[\s_-]+/g, '-')
      .replace(/^-+|-+$/g, '');
  }

  async findPublic(category?: string) {
    const where: Prisma.ServiceWhereInput = {
      isPublished: true,
      isArchived: false,
    };

    if (category && category !== 'All') {
      where.category = { equals: category, mode: 'insensitive' };
    }

    return this.prisma.service.findMany({
      where,
      orderBy: { order: 'asc' },
    });
  }

  async findBySlug(slug: string) {
    const service = await this.prisma.service.findFirst({
      where: {
        slug,
        isPublished: true,
        isArchived: false,
      },
    });

    if (!service) {
      throw new NotFoundException(`Service with slug '${slug}' not found`);
    }

    return service;
  }

  async findAllAdmin() {
    return this.prisma.service.findMany({
      where: { isArchived: false },
      orderBy: { order: 'asc' },
    });
  }

  async findById(id: string) {
    const service = await this.prisma.service.findUnique({
      where: { id },
    });

    if (!service || service.isArchived) {
      throw new NotFoundException(`Service with ID '${id}' not found`);
    }

    return service;
  }

  async create(dto: CreateServiceDto, userId?: string, ipAddress?: string) {
    const slug = dto.slug ? this.slugify(dto.slug) : this.slugify(dto.title);

    const existing = await this.prisma.service.findUnique({ where: { slug } });
    if (existing) {
      throw new ConflictException(`Service with slug '${slug}' already exists`);
    }

    const service = await this.prisma.service.create({
      data: {
        title: dto.title,
        slug,
        shortDescription: dto.shortDescription || null,
        description: dto.description,
        category: dto.category || 'General',
        coverImage: dto.coverImage || null,
        galleryImages: dto.galleryImages || Prisma.DbNull,
        featured: dto.featured ?? false,
        isPublished: dto.isPublished ?? true,
        order: dto.order ?? 0,
        seoTitle: dto.seoTitle || null,
        seoDescription: dto.seoDescription || null,
      },
    });

    await this.prisma.auditLog.create({
      data: {
        userId: userId || null,
        action: 'CREATE_SERVICE',
        entity: 'Service',
        entityId: service.id,
        details: { title: service.title, slug: service.slug },
        ipAddress: ipAddress || null,
      },
    });

    return service;
  }

  async update(id: string, dto: UpdateServiceDto, userId?: string, ipAddress?: string) {
    await this.findById(id);

    const data: Prisma.ServiceUpdateInput = { ...dto };
    if (dto.slug) {
      data.slug = this.slugify(dto.slug);
      const existing = await this.prisma.service.findFirst({
        where: { slug: data.slug as string, NOT: { id } },
      });
      if (existing) {
        throw new ConflictException(`Service with slug '${data.slug}' already exists`);
      }
    }

    const updated = await this.prisma.service.update({
      where: { id },
      data,
    });

    await this.prisma.auditLog.create({
      data: {
        userId: userId || null,
        action: 'UPDATE_SERVICE',
        entity: 'Service',
        entityId: id,
        details: { title: updated.title, updates: JSON.parse(JSON.stringify(dto)) },
        ipAddress: ipAddress || null,
      },
    });

    return updated;
  }

  async delete(id: string, userId?: string, ipAddress?: string) {
    await this.findById(id);

    await this.prisma.service.update({
      where: { id },
      data: { isArchived: true },
    });

    await this.prisma.auditLog.create({
      data: {
        userId: userId || null,
        action: 'ARCHIVE_SERVICE',
        entity: 'Service',
        entityId: id,
        ipAddress: ipAddress || null,
      },
    });

    return { message: 'Service archived successfully' };
  }
}
