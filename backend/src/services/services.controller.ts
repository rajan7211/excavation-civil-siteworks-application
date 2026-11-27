import { Controller, Get, Param, Query } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse, ApiQuery } from '@nestjs/swagger';
import { ServicesService } from './services.service';

@ApiTags('Services')
@Controller('services')
export class ServicesController {
  constructor(private readonly servicesService: ServicesService) {}

  @Get()
  @ApiOperation({ summary: 'Get all published services (Public)' })
  @ApiQuery({ name: 'category', required: false, description: 'Filter by service category' })
  @ApiResponse({ status: 200, description: 'List of published services' })
  async findPublic(@Query('category') category?: string) {
    return this.servicesService.findPublic(category);
  }

  @Get(':slug')
  @ApiOperation({ summary: 'Get service details by slug (Public)' })
  @ApiResponse({ status: 200, description: 'Service details' })
  @ApiResponse({ status: 404, description: 'Service not found' })
  async findBySlug(@Param('slug') slug: string) {
    return this.servicesService.findBySlug(slug);
  }
}
