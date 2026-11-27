import { Module } from '@nestjs/common';
import { SeoService } from './seo.service';
import { SeoController } from './seo.controller';
import { AdminSeoController } from './admin-seo.controller';

@Module({
  controllers: [SeoController, AdminSeoController],
  providers: [SeoService],
  exports: [SeoService],
})
export class SeoModule {}
