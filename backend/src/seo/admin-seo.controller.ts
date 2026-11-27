import { Controller, Get, Patch, Param, Body, UseGuards, Req } from '@nestjs/common';
import type { Request } from 'express';
import { ApiTags, ApiOperation, ApiResponse, ApiBearerAuth } from '@nestjs/swagger';
import { Role } from '@prisma/client';
import { SeoService } from './seo.service';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { RolesGuard } from '../auth/guards/roles.guard';
import { Roles } from '../auth/decorators/roles.decorator';
import { CurrentUser } from '../auth/decorators/current-user.decorator';

@ApiTags('Admin SEO')
@ApiBearerAuth()
@UseGuards(JwtAuthGuard, RolesGuard)
@Controller('admin/seo')
export class AdminSeoController {
  constructor(private readonly seoService: SeoService) {}

  @Get()
  @Roles(Role.SUPER_ADMIN, Role.ADMIN, Role.EDITOR)
  @ApiOperation({ summary: 'Get all page SEO metadata (Admin)' })
  @ApiResponse({ status: 200, description: 'All SEO entries' })
  async getAll() {
    return this.seoService.getAllSeo();
  }

  @Patch(':id')
  @Roles(Role.SUPER_ADMIN, Role.ADMIN)
  @ApiOperation({ summary: 'Update page SEO metadata (Admin)' })
  @ApiResponse({ status: 200, description: 'SEO updated' })
  async update(
    @Param('id') id: string,
    @Body() body: { title?: string; metaDescription?: string; canonicalUrl?: string; keywords?: string },
    @CurrentUser('id') userId: string,
    @Req() req: Request,
  ) {
    return this.seoService.updateSeo(id, body, userId, req.ip);
  }
}
