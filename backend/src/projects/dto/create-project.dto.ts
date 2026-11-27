import {
  IsString,
  IsNotEmpty,
  IsOptional,
  IsBoolean,
  IsInt,
  IsArray,
  ValidateNested,
} from 'class-validator';
import { Type } from 'class-transformer';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';

export class ProjectImageDto {
  @ApiProperty({ example: 'https://images.unsplash.com/...' })
  @IsString()
  @IsNotEmpty()
  url: string;

  @ApiPropertyOptional({ example: 'Excavation phase 1' })
  @IsString()
  @IsOptional()
  caption?: string;

  @ApiPropertyOptional({ example: 0 })
  @IsInt()
  @IsOptional()
  order?: number;

  @ApiPropertyOptional({ example: false })
  @IsBoolean()
  @IsOptional()
  isCover?: boolean;
}

export class CreateProjectDto {
  @ApiProperty({ example: 'Olympic Ridge Highway Extension' })
  @IsString()
  @IsNotEmpty()
  title: string;

  @ApiPropertyOptional({ example: 'olympic-ridge-highway-extension' })
  @IsString()
  @IsOptional()
  slug?: string;

  @ApiProperty({ example: 'Mass excavation of 180,000 m³ of soil and aggregate...' })
  @IsString()
  @IsNotEmpty()
  description: string;

  @ApiProperty({ example: 'Kitsap County, WA' })
  @IsString()
  @IsNotEmpty()
  location: string;

  @ApiProperty({ example: 'Civil' })
  @IsString()
  @IsNotEmpty()
  category: string;

  @ApiPropertyOptional({ example: 'State Dept of Transportation' })
  @IsString()
  @IsOptional()
  client?: string;

  @ApiPropertyOptional({ example: '2025' })
  @IsString()
  @IsOptional()
  completionDate?: string;

  @ApiPropertyOptional({ example: 'https://images.unsplash.com/...' })
  @IsString()
  @IsOptional()
  coverImage?: string;

  @ApiPropertyOptional({ example: true })
  @IsBoolean()
  @IsOptional()
  featured?: boolean;

  @ApiPropertyOptional({ example: true })
  @IsBoolean()
  @IsOptional()
  isPublished?: boolean;

  @ApiPropertyOptional({ example: 0 })
  @IsInt()
  @IsOptional()
  order?: number;

  @ApiPropertyOptional({ example: 'Olympic Ridge Civil Project | ECS' })
  @IsString()
  @IsOptional()
  seoTitle?: string;

  @ApiPropertyOptional({ example: 'Civil highway earthmoving project' })
  @IsString()
  @IsOptional()
  seoDescription?: string;

  @ApiPropertyOptional({ type: [ProjectImageDto] })
  @IsArray()
  @IsOptional()
  @ValidateNested({ each: true })
  @Type(() => ProjectImageDto)
  images?: ProjectImageDto[];
}
