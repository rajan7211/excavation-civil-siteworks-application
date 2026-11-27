import { IsEnum, IsNotEmpty } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';
import { EnquiryStatus } from '@prisma/client';

export class UpdateEnquiryStatusDto {
  @ApiProperty({ enum: EnquiryStatus, example: EnquiryStatus.CONTACTED })
  @IsEnum(EnquiryStatus, { message: 'status must be a valid EnquiryStatus (NEW, CONTACTED, QUOTATION_SENT, CONVERTED, CLOSED)' })
  @IsNotEmpty()
  status: EnquiryStatus;
}
