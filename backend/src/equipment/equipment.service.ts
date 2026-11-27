import { Injectable, NotFoundException, ConflictException } from '@nestjs/common';
import { Prisma } from '@prisma/client';
import { PrismaService } from '../prisma/prisma.service';
import { CreateEquipmentDto } from './dto/create-equipment.dto';
import { UpdateEquipmentDto } from './dto/update-equipment.dto';

@Injectable()
export class EquipmentService {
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
    const where: Prisma.EquipmentWhereInput = {
      isArchived: false,
    };

    if (category && category !== 'All') {
      where.category = { equals: category, mode: 'insensitive' };
    }

    return this.prisma.equipment.findMany({
      where,
      orderBy: { order: 'asc' },
    });
  }

  async findBySlug(slug: string) {
    const item = await this.prisma.equipment.findFirst({
      where: {
        slug,
        isArchived: false,
      },
    });

    if (!item) {
      throw new NotFoundException(`Equipment with slug '${slug}' not found`);
    }

    return item;
  }

  async findAllAdmin() {
    return this.prisma.equipment.findMany({
      where: { isArchived: false },
      orderBy: { order: 'asc' },
    });
  }

  async findById(id: string) {
    const item = await this.prisma.equipment.findUnique({
      where: { id },
    });

    if (!item || item.isArchived) {
      throw new NotFoundException(`Equipment with ID '${id}' not found`);
    }

    return item;
  }

  async create(dto: CreateEquipmentDto, userId?: string, ipAddress?: string) {
    const slug = dto.slug ? this.slugify(dto.slug) : this.slugify(dto.name);

    const existing = await this.prisma.equipment.findUnique({ where: { slug } });
    if (existing) {
      throw new ConflictException(`Equipment with slug '${slug}' already exists`);
    }

    const equipment = await this.prisma.equipment.create({
      data: {
        name: dto.name,
        slug,
        category: dto.category,
        description: dto.description,
        image: dto.image || null,
        specifications: dto.specifications || {},
        availability: dto.availability || 'AVAILABLE',
        order: dto.order ?? 0,
      },
    });

    await this.prisma.auditLog.create({
      data: {
        userId: userId || null,
        action: 'CREATE_EQUIPMENT',
        entity: 'Equipment',
        entityId: equipment.id,
        details: { name: equipment.name, category: equipment.category },
        ipAddress: ipAddress || null,
      },
    });

    return equipment;
  }

  async update(id: string, dto: UpdateEquipmentDto, userId?: string, ipAddress?: string) {
    await this.findById(id);

    const data: Prisma.EquipmentUpdateInput = { ...dto };
    if (dto.slug) {
      data.slug = this.slugify(dto.slug);
      const existing = await this.prisma.equipment.findFirst({
        where: { slug: data.slug as string, NOT: { id } },
      });
      if (existing) {
        throw new ConflictException(`Equipment with slug '${data.slug}' already exists`);
      }
    }

    const updated = await this.prisma.equipment.update({
      where: { id },
      data,
    });

    await this.prisma.auditLog.create({
      data: {
        userId: userId || null,
        action: 'UPDATE_EQUIPMENT',
        entity: 'Equipment',
        entityId: id,
        details: { name: updated.name, updates: JSON.parse(JSON.stringify(dto)) },
        ipAddress: ipAddress || null,
      },
    });

    return updated;
  }

  async delete(id: string, userId?: string, ipAddress?: string) {
    await this.findById(id);

    await this.prisma.equipment.update({
      where: { id },
      data: { isArchived: true },
    });

    await this.prisma.auditLog.create({
      data: {
        userId: userId || null,
        action: 'ARCHIVE_EQUIPMENT',
        entity: 'Equipment',
        entityId: id,
        ipAddress: ipAddress || null,
      },
    });

    return { message: 'Equipment archived successfully' };
  }
}
