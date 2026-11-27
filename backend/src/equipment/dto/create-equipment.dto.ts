import {
  IsString,
  IsNotEmpty,
  IsOptional,
  IsInt,
  IsEnum,
  IsObject,
} from 'class-validator';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { EquipmentAvailability } from '@prisma/client';

export class CreateEquipmentDto {
  @ApiProperty({ example: 'CAT 320 Hydraulic Excavator' })
  @IsString()
  @IsNotEmpty()
  name: string;

  @ApiPropertyOptional({ example: 'cat-320-hydraulic-excavator' })
  @IsString()
  @IsOptional()
  slug?: string;

  @ApiProperty({ example: 'Excavators' })
  @IsString()
  @IsNotEmpty()
  category: string;

  @ApiProperty({ example: 'Heavy excavator with 3D GPS laser grading integration.' })
  @IsString()
  @IsNotEmpty()
  description: string;

  @ApiPropertyOptional({ example: 'https://images.unsplash.com/...' })
  @IsString()
  @IsOptional()
  image?: string;

  @ApiPropertyOptional({ example: { EnginePower: '174 HP', OperatingWeight: '22,500 kg' } })
  @IsObject()
  @IsOptional()
  specifications?: Record<string, string>;

  @ApiPropertyOptional({ enum: EquipmentAvailability, example: EquipmentAvailability.AVAILABLE })
  @IsEnum(EquipmentAvailability)
  @IsOptional()
  availability?: EquipmentAvailability;

  @ApiPropertyOptional({ example: 0 })
  @IsInt()
  @IsOptional()
  order?: number;
}
