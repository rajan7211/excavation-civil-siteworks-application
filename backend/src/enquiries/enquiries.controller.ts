import { Controller, Post, Body, Req } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse } from '@nestjs/swagger';
import type { Request } from 'express';
import { EnquiriesService } from './enquiries.service';
import { CreateEnquiryDto } from './dto/create-enquiry.dto';

@ApiTags('Enquiries')
@Controller('enquiries')
export class EnquiriesController {
  constructor(private readonly enquiriesService: EnquiriesService) {}

  @Post()
  @ApiOperation({ summary: 'Submit a new quote request or contact enquiry (Public)' })
  @ApiResponse({ status: 201, description: 'Enquiry successfully submitted' })
  @ApiResponse({ status: 400, description: 'Validation failed' })
  async create(@Body() dto: CreateEnquiryDto, @Req() req: Request) {
    const ip = req.ip || req.socket.remoteAddress;
    return this.enquiriesService.create(dto, ip);
  }
}
