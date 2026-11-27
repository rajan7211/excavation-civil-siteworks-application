import { Controller, Get, Patch, Body, UseGuards, Req } from '@nestjs/common';
import type { Request } from 'express';
import { ApiTags, ApiOperation, ApiResponse, ApiBearerAuth } from '@nestjs/swagger';
import { Role } from '@prisma/client';
import { SettingsService } from './settings.service';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { RolesGuard } from '../auth/guards/roles.guard';
import { Roles } from '../auth/decorators/roles.decorator';
import { CurrentUser } from '../auth/decorators/current-user.decorator';

@ApiTags('Admin Settings')
@ApiBearerAuth()
@UseGuards(JwtAuthGuard, RolesGuard)
@Controller('admin/settings')
export class AdminSettingsController {
  constructor(private readonly settingsService: SettingsService) {}

  @Get()
  @Roles(Role.SUPER_ADMIN, Role.ADMIN, Role.EDITOR)
  @ApiOperation({ summary: 'Get all site settings (Admin)' })
  @ApiResponse({ status: 200, description: 'All site settings' })
  async getAll() {
    return this.settingsService.getAllSettings();
  }

  @Patch()
  @Roles(Role.SUPER_ADMIN, Role.ADMIN)
  @ApiOperation({ summary: 'Update site settings key-values (Admin)' })
  @ApiResponse({ status: 200, description: 'Settings updated successfully' })
  async update(
    @Body() settings: Record<string, string>,
    @CurrentUser('id') userId: string,
    @Req() req: Request,
  ) {
    return this.settingsService.updateSettings(settings, userId, req.ip);
  }
}
