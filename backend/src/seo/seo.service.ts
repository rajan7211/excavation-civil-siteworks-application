import { Injectable, NotFoundException } from '@nestjs/common';
import { Prisma } from '@prisma/client';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class SeoService {
  constructor(private readonly prisma: PrismaService) {}

  async getPageSeo(pageSlug: string) {
    const seo = await this.prisma.pageSEO.findUnique({
      where: { pageSlug },
    });

    if (!seo) {
      throw new NotFoundException(`SEO data for page '${pageSlug}' not found`);
    }

    return seo;
  }

  async getAllSeo() {
    return this.prisma.pageSEO.findMany({
      orderBy: { pageSlug: 'asc' },
    });
  }

  async updateSeo(id: string, data: Prisma.PageSEOUpdateInput, userId?: string, ipAddress?: string) {
    const existing = await this.prisma.pageSEO.findUnique({ where: { id } });
    if (!existing) {
      throw new NotFoundException(`Page SEO with ID '${id}' not found`);
    }

    const updated = await this.prisma.pageSEO.update({
      where: { id },
      data,
    });

    await this.prisma.auditLog.create({
      data: {
        userId: userId || null,
        action: 'UPDATE_PAGE_SEO',
        entity: 'PageSEO',
        entityId: id,
        details: { pageSlug: updated.pageSlug },
        ipAddress: ipAddress || null,
      },
    });

    return updated;
  }
}
