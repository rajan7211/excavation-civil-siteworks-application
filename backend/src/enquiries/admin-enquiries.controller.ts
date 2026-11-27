import {
  Controller,
  Get,
  Patch,
  Post,
  Delete,
  Param,
  Body,
  Query,
  UseGuards,
  Req,
} from '@nestjs/common';
import type { Request } from 'express';
import { ApiTags, ApiOperation, ApiResponse, ApiBearerAuth, ApiQuery } from '@nestjs/swagger';
import { Role, EnquiryStatus } from '@prisma/client';
import { EnquiriesService } from './enquiries.service';
import { UpdateEnquiryStatusDto } from './dto/update-enquiry-status.dto';
import { AddEnquiryNoteDto } from './dto/add-enquiry-note.dto';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { RolesGuard } from '../auth/guards/roles.guard';
import { Roles } from '../auth/decorators/roles.decorator';
import { CurrentUser } from '../auth/decorators/current-user.decorator';

@ApiTags('Admin Enquiries')
@ApiBearerAuth()
@UseGuards(JwtAuthGuard, RolesGuard)
@Controller('admin/enquiries')
export class AdminEnquiriesController {
  constructor(private readonly enquiriesService: EnquiriesService) {}

  @Get()
  @Roles(Role.SUPER_ADMIN, Role.ADMIN, Role.EDITOR)
  @ApiOperation({ summary: 'Get all enquiries with filters & pagination (Admin)' })
  @ApiQuery({ name: 'page', required: false, type: Number })
  @ApiQuery({ name: 'limit', required: false, type: Number })
  @ApiQuery({ name: 'status', required: false, enum: EnquiryStatus })
  @ApiQuery({ name: 'search', required: false, type: String })
  @ApiResponse({ status: 200, description: 'Paginated list of enquiries' })
  async findAll(
    @Query('page') page?: string,
    @Query('limit') limit?: string,
    @Query('status') status?: EnquiryStatus,
    @Query('search') search?: string,
  ) {
    return this.enquiriesService.findAll({
      page: page ? parseInt(page, 10) : undefined,
      limit: limit ? parseInt(limit, 10) : undefined,
      status,
      search,
    });
  }

  @Get(':id')
  @Roles(Role.SUPER_ADMIN, Role.ADMIN, Role.EDITOR)
  @ApiOperation({ summary: 'Get single enquiry details with note history (Admin)' })
  @ApiResponse({ status: 200, description: 'Enquiry details' })
  @ApiResponse({ status: 404, description: 'Enquiry not found' })
  async findOne(@Param('id') id: string) {
    return this.enquiriesService.findOne(id);
  }

  @Patch(':id/status')
  @Roles(Role.SUPER_ADMIN, Role.ADMIN, Role.EDITOR)
  @ApiOperation({ summary: 'Update enquiry status (Admin)' })
  @ApiResponse({ status: 200, description: 'Status updated' })
  async updateStatus(
    @Param('id') id: string,
    @Body() dto: UpdateEnquiryStatusDto,
    @CurrentUser('id') userId: string,
    @Req() req: Request,
  ) {
    return this.enquiriesService.updateStatus(id, dto.status, userId, req.ip);
  }

  @Post(':id/notes')
  @Roles(Role.SUPER_ADMIN, Role.ADMIN, Role.EDITOR)
  @ApiOperation({ summary: 'Add internal staff note to enquiry (Admin)' })
  @ApiResponse({ status: 201, description: 'Note added' })
  async addNote(
    @Param('id') id: string,
    @Body() dto: AddEnquiryNoteDto,
    @CurrentUser('id') userId: string,
    @Req() req: Request,
  ) {
    return this.enquiriesService.addNote(id, dto.note, userId, req.ip);
  }

  @Delete(':id')
  @Roles(Role.SUPER_ADMIN, Role.ADMIN)
  @ApiOperation({ summary: 'Archive enquiry (Admin)' })
  @ApiResponse({ status: 200, description: 'Enquiry archived' })
  async delete(
    @Param('id') id: string,
    @CurrentUser('id') userId: string,
    @Req() req: Request,
  ) {
    return this.enquiriesService.delete(id, userId, req.ip);
  }
}
