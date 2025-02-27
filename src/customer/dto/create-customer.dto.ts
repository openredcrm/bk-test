import { ApiProperty } from '@nestjs/swagger';
import {
  IsNotEmpty,
  IsString,
  IsOptional,
  IsEmail,
  IsNumber,
  IsDate,
  IsBoolean,
  MinLength,
  MaxLength,
  IsEnum,
} from 'class-validator';
import { Type } from 'class-transformer';

export enum PriorityEnum {
  ALTA = 'ALTA',
  MEDIA = 'MEDIA',
  BAJA = 'BAJA',
}

export class CreateCustomerDto {
  @ApiProperty({ example: 1, description: 'Customer category ID' })
  @IsNotEmpty()
  @IsNumber()
  @Type(() => Number)
  customerCategoryId: number;

  @ApiProperty({ example: 'Yovan', description: 'Customer name' })
  @IsNotEmpty()
  @IsString()
  @MinLength(3)
  @MaxLength(250)
  name: string;

  @ApiProperty({ example: 'TAX123', description: 'Tax ID' })
  @IsNotEmpty()
  @IsString()
  @MaxLength(255)
  taxId: string;

  @ApiProperty({
    required: false,
    example: 'Retail',
    description: 'Business activity',
  })
  @IsOptional()
  @IsString()
  @MaxLength(60)
  activity?: string;

  @ApiProperty({
    required: false,
    example: 'Yovan Enovore',
    description: 'Contact person',
  })
  @IsOptional()
  @IsString()
  @MaxLength(150)
  contact?: string;

  @ApiProperty({
    required: false,
    example: '1234567890',
    description: 'Cellphone number',
  })
  @IsOptional()
  @IsString()
  @MaxLength(30)
  cellphone?: string;

  @ApiProperty({
    required: false,
    example: 'yovan@example.com',
    description: 'Email address',
  })
  @IsOptional()
  @IsEmail()
  @MaxLength(60)
  email?: string;

  @ApiProperty({
    required: false,
    example: '123 Main St',
    description: 'Physical address',
  })
  @IsOptional()
  @IsString()
  @MaxLength(60)
  address?: string;

  @ApiProperty({ required: false, example: 40.7128, description: 'Latitude' })
  @IsOptional()
  @IsNumber()
  @Type(() => Number)
  latitude?: number;

  @ApiProperty({ required: false, example: -74.006, description: 'Longitude' })
  @IsOptional()
  @IsNumber()
  @Type(() => Number)
  longitude?: number;

  @ApiProperty({
    required: false,
    example: '1990-01-01',
    description: 'Birth date',
  })
  @IsOptional()
  @Type(() => Date)
  @IsDate()
  birthDate?: Date;

  @ApiProperty({
    required: false,
    example: 1000.0,
    description: 'Credit limit',
  })
  @IsOptional()
  @IsNumber()
  @Type(() => Number)
  creditLimit?: number;

  @ApiProperty({
    required: false,
    example: true,
    description: 'Customer status',
  })
  @IsOptional()
  @IsBoolean()
  @Type(() => Boolean)
  status?: boolean;

  @IsEnum(PriorityEnum)
  @IsOptional()
  priority?: PriorityEnum = PriorityEnum.MEDIA;
}
