import { IsNotEmpty, IsString, IsOptional, IsEmail, MaxLength } from 'class-validator';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';

export class CreateEnquiryDto {
  @ApiProperty({ example: 'David Miller', description: 'Customer or contractor name' })
  @IsString()
  @IsNotEmpty({ message: 'Name is required' })
  @MaxLength(100)
  name!: string;

  @ApiProperty({ example: '360.555.0199', description: 'Contact phone number' })
  @IsString()
  @IsNotEmpty({ message: 'Phone number is required' })
  @MaxLength(30)
  phone!: string;

  @ApiPropertyOptional({ example: 'david@construction.com', description: 'Email address' })
  @IsOptional()
  @IsEmail({}, { message: 'Invalid email address' })
  email?: string;

  @ApiPropertyOptional({ example: 'Bremerton, WA', description: 'Job site location' })
  @IsOptional()
  @IsString()
  @MaxLength(200)
  location?: string;

  @ApiPropertyOptional({ example: 'Residential Excavation', description: 'Service requested' })
  @IsOptional()
  @IsString()
  serviceRequired?: string;

  @ApiPropertyOptional({ example: '15,000 sq ft', description: 'Estimated project area or scope' })
  @IsOptional()
  @IsString()
  estimatedArea?: string;

  @ApiProperty({ example: 'Need full site clearing and foundation trenching for a 3-lot custom build.', description: 'Project description / details' })
  @IsString()
  @IsNotEmpty({ message: 'Project details / message is required' })
  @MaxLength(2000)
  message!: string;
}
