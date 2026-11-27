import { Injectable, NotFoundException, ConflictException } from '@nestjs/common';
import { Prisma } from '@prisma/client';
import { PrismaService } from '../prisma/prisma.service';
import { CreateProjectDto } from './dto/create-project.dto';
import { UpdateProjectDto } from './dto/update-project.dto';

@Injectable()
export class ProjectsService {
  constructor(private readonly prisma: PrismaService) {}

  private slugify(text: string): string {
    return text
      .toLowerCase()
      .trim()
      .replace(/[^\w\s-]/g, '')
      .replace(/[\s_-]+/g, '-')
      .replace(/^-+|-+$/g, '');
  }

  async findPublic(category?: string, featured?: boolean) {
    const where: Prisma.ProjectWhereInput = {
      isPublished: true,
      isArchived: false,
    };

    if (category && category !== 'All') {
      where.category = { equals: category, mode: 'insensitive' };
    }

    if (featured !== undefined) {
      where.featured = featured;
    }

    return this.prisma.project.findMany({
      where,
      orderBy: { order: 'asc' },
      include: {
        images: {
          orderBy: { order: 'asc' },
        },
      },
    });
  }

  async findBySlug(slug: string) {
    const project = await this.prisma.project.findFirst({
      where: {
        slug,
        isPublished: true,
        isArchived: false,
      },
      include: {
        images: {
          orderBy: { order: 'asc' },
        },
      },
    });

    if (!project) {
      throw new NotFoundException(`Project with slug '${slug}' not found`);
    }

    return project;
  }

  async findAllAdmin() {
    return this.prisma.project.findMany({
      where: { isArchived: false },
      orderBy: { order: 'asc' },
      include: {
        images: {
          orderBy: { order: 'asc' },
        },
      },
    });
  }

  async findById(id: string) {
    const project = await this.prisma.project.findUnique({
      where: { id },
      include: {
        images: {
          orderBy: { order: 'asc' },
        },
      },
    });

    if (!project || project.isArchived) {
      throw new NotFoundException(`Project with ID '${id}' not found`);
    }

    return project;
  }

  async create(dto: CreateProjectDto, userId?: string, ipAddress?: string) {
    const slug = dto.slug ? this.slugify(dto.slug) : this.slugify(dto.title);

    const existing = await this.prisma.project.findUnique({ where: { slug } });
    if (existing) {
      throw new ConflictException(`Project with slug '${slug}' already exists`);
    }

    const { images, ...projectData } = dto;

    const project = await this.prisma.project.create({
      data: {
        title: projectData.title,
        slug,
        description: projectData.description,
        location: projectData.location,
        category: projectData.category,
        client: projectData.client || null,
        completionDate: projectData.completionDate || null,
        coverImage: projectData.coverImage || null,
        featured: projectData.featured ?? false,
        isPublished: projectData.isPublished ?? true,
        order: projectData.order ?? 0,
        seoTitle: projectData.seoTitle || null,
        seoDescription: projectData.seoDescription || null,
        images: images && images.length > 0 ? {
          create: images.map((img, idx) => ({
            url: img.url,
            caption: img.caption || null,
            order: img.order ?? idx,
            isCover: img.isCover ?? false,
          })),
        } : undefined,
      },
      include: {
        images: true,
      },
    });

    await this.prisma.auditLog.create({
      data: {
        userId: userId || null,
        action: 'CREATE_PROJECT',
        entity: 'Project',
        entityId: project.id,
        details: { title: project.title, slug: project.slug },
        ipAddress: ipAddress || null,
      },
    });

    return project;
  }

  async update(id: string, dto: UpdateProjectDto, userId?: string, ipAddress?: string) {
    await this.findById(id);

    const { images, ...rest } = dto;
    const data: Prisma.ProjectUpdateInput = { ...rest };

    if (dto.slug) {
      data.slug = this.slugify(dto.slug);
      const existing = await this.prisma.project.findFirst({
        where: { slug: data.slug as string, NOT: { id } },
      });
      if (existing) {
        throw new ConflictException(`Project with slug '${data.slug}' already exists`);
      }
    }

    // If new images provided, sync them
    if (images !== undefined) {
      await this.prisma.projectImage.deleteMany({ where: { projectId: id } });
      if (images.length > 0) {
        await this.prisma.projectImage.createMany({
          data: images.map((img, idx) => ({
            projectId: id,
            url: img.url,
            caption: img.caption || null,
            order: img.order ?? idx,
            isCover: img.isCover ?? false,
          })),
        });
      }
    }

    const updated = await this.prisma.project.update({
      where: { id },
      data,
      include: {
        images: {
          orderBy: { order: 'asc' },
        },
      },
    });

    await this.prisma.auditLog.create({
      data: {
        userId: userId || null,
        action: 'UPDATE_PROJECT',
        entity: 'Project',
        entityId: id,
        details: { title: updated.title, updates: JSON.parse(JSON.stringify(rest)) },
        ipAddress: ipAddress || null,
      },
    });

    return updated;
  }

  async delete(id: string, userId?: string, ipAddress?: string) {
    await this.findById(id);

    await this.prisma.project.update({
      where: { id },
      data: { isArchived: true },
    });

    await this.prisma.auditLog.create({
      data: {
        userId: userId || null,
        action: 'ARCHIVE_PROJECT',
        entity: 'Project',
        entityId: id,
        ipAddress: ipAddress || null,
      },
    });

    return { message: 'Project archived successfully' };
  }
}
