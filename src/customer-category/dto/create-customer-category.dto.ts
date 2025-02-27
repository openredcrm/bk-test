import { IsNotEmpty, IsString, MinLength, MaxLength } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class CreateCustomerCategoryDto {
  @ApiProperty({ description: 'Category description' })
  @IsNotEmpty()
  @IsString()
  @MinLength(3)
  @MaxLength(200)
  description: string;

  @ApiProperty({ description: 'Category initials (3 characters)' })
  @IsNotEmpty()
  @IsString()
  @MinLength(3)
  @MaxLength(3)
  initials: string;
}
