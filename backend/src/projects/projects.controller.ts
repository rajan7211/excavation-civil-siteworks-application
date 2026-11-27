import { Controller, Get, Param, Query } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse, ApiQuery } from '@nestjs/swagger';
import { ProjectsService } from './projects.service';

@ApiTags('Projects')
@Controller('projects')
export class ProjectsController {
  constructor(private readonly projectsService: ProjectsService) {}

  @Get()
  @ApiOperation({ summary: 'Get all published projects (Public)' })
  @ApiQuery({ name: 'category', required: false, description: 'Filter by category (Residential, Commercial, Civil, Environmental)' })
  @ApiQuery({ name: 'featured', required: false, type: Boolean, description: 'Filter featured projects' })
  @ApiResponse({ status: 200, description: 'List of published projects' })
  async findPublic(
    @Query('category') category?: string,
    @Query('featured') featured?: string,
  ) {
    const isFeatured = featured !== undefined ? featured === 'true' : undefined;
    return this.projectsService.findPublic(category, isFeatured);
  }

  @Get(':slug')
  @ApiOperation({ summary: 'Get project details with image gallery by slug (Public)' })
  @ApiResponse({ status: 200, description: 'Project details' })
  @ApiResponse({ status: 404, description: 'Project not found' })
  async findBySlug(@Param('slug') slug: string) {
    return this.projectsService.findBySlug(slug);
  }
}
