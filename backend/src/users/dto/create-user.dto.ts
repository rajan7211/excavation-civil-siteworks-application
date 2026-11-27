import { IsEmail, IsNotEmpty, IsString, MinLength, IsEnum, IsOptional, IsBoolean } from 'class-validator';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { Role } from '@prisma/client';

export class CreateUserDto {
  @ApiProperty({ example: 'john@ecs.com', description: 'Admin email' })
  @IsEmail({}, { message: 'Invalid email address' })
  @IsNotEmpty({ message: 'Email is required' })
  email!: string;

  @ApiProperty({ example: 'John Contractor', description: 'Full name' })
  @IsString()
  @IsNotEmpty({ message: 'Name is required' })
  name!: string;

  @ApiProperty({ example: 'SecurePassword123', description: 'Initial password' })
  @IsString()
  @IsNotEmpty({ message: 'Password is required' })
  @MinLength(6, { message: 'Password must be at least 6 characters' })
  password!: string;

  @ApiPropertyOptional({ enum: Role, default: Role.EDITOR, description: 'Role' })
  @IsOptional()
  @IsEnum(Role, { message: 'Role must be SUPER_ADMIN, ADMIN, or EDITOR' })
  role?: Role = Role.EDITOR;

  @ApiPropertyOptional({ default: true, description: 'Active status' })
  @IsOptional()
  @IsBoolean()
  isActive?: boolean = true;
}
