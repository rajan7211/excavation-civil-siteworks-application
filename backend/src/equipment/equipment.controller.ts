import { Controller, Get, Param, Query } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse, ApiQuery } from '@nestjs/swagger';
import { EquipmentService } from './equipment.service';

@ApiTags('Equipment')
@Controller('equipment')
export class EquipmentController {
  constructor(private readonly equipmentService: EquipmentService) {}

  @Get()
  @ApiOperation({ summary: 'Get all equipment in fleet (Public)' })
  @ApiQuery({ name: 'category', required: false, description: 'Filter by machinery category' })
  @ApiResponse({ status: 200, description: 'Equipment fleet list' })
  async findPublic(@Query('category') category?: string) {
    return this.equipmentService.findPublic(category);
  }

  @Get(':slug')
  @ApiOperation({ summary: 'Get equipment details and specifications by slug (Public)' })
  @ApiResponse({ status: 200, description: 'Equipment details' })
  @ApiResponse({ status: 404, description: 'Equipment not found' })
  async findBySlug(@Param('slug') slug: string) {
    return this.equipmentService.findBySlug(slug);
  }
}
