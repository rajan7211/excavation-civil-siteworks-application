import { Controller, Get, Param } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse } from '@nestjs/swagger';
import { SeoService } from './seo.service';

@ApiTags('SEO')
@Controller('seo')
export class SeoController {
  constructor(private readonly seoService: SeoService) {}

  @Get(':slug')
  @ApiOperation({ summary: 'Get SEO metadata for a page slug (Public)' })
  @ApiResponse({ status: 200, description: 'Page SEO metadata' })
  @ApiResponse({ status: 404, description: 'SEO data not found' })
  async getPageSeo(@Param('slug') slug: string) {
    return this.seoService.getPageSeo(slug);
  }
}
