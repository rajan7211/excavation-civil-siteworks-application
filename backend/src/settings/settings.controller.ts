import { Controller, Get } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse } from '@nestjs/swagger';
import { SettingsService } from './settings.service';

@ApiTags('Settings')
@Controller('settings')
export class SettingsController {
  constructor(private readonly settingsService: SettingsService) {}

  @Get('public')
  @ApiOperation({ summary: 'Get public site settings and contact info (Public)' })
  @ApiResponse({ status: 200, description: 'Public site settings' })
  async getPublicSettings() {
    return this.settingsService.getPublicSettings();
  }
}
