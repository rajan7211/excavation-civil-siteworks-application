import { IsNotEmpty, IsString, MaxLength } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class AddEnquiryNoteDto {
  @ApiProperty({ example: 'Spoke with client on phone. Site visit scheduled for Monday 10 AM.', maxLength: 2000 })
  @IsString()
  @IsNotEmpty({ message: 'Note content cannot be empty' })
  @MaxLength(2000)
  note: string;
}
