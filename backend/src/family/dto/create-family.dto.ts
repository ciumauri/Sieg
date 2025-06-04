import {
  IsString,
  IsOptional,
  IsNumber,
  IsNotEmpty,
  IsArray,
} from 'class-validator';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';

export class CreateFamilyDto {
  @ApiProperty({ example: 'Família Silva' })
  @IsString()
  @IsNotEmpty()
  responsibleName: string;

  @ApiProperty({ example: 'Rua das Flores, 123' })
  @IsString()
  @IsNotEmpty()
  relationship: string;

  @ApiProperty({ example: 'Feminino' })
  @IsString()
  gender: string;

  @ApiProperty({ example: '123.456.789-00' })
  @IsString()
  cpf: string;

  @ApiProperty({ example: '12.345.678-9' })
  @IsString()
  rg: string;

  @ApiProperty({ example: 'Advogado' })
  @IsString()
  profession: string;

  @ApiProperty({ example: 5000 })
  @IsNumber()
  monthlyIncome: number;

  @ApiProperty({ example: '(11) 99999-9999' })
  @IsString()
  phone: string;

  @ApiPropertyOptional({ example: '123456789' })
  @IsOptional()
  @IsString()
  nis?: string;

  @ApiPropertyOptional({ example: 'Título de Eleitor' })
  @IsOptional()
  @IsString()
  voterTitle?: string;

  @ApiProperty({ example: 'Casado' })
  @IsString()
  maritalStatus: string;

  @ApiProperty({ example: 'Rua das Flores, 123' })
  @IsString()
  address: string;

  @ApiPropertyOptional({ example: 'Centro' })
  @IsOptional()
  @IsString()
  neighborhood?: string;

  @ApiPropertyOptional({ example: 'São Paulo' })
  @IsOptional()
  @IsString()
  city?: string;

  @ApiPropertyOptional({ example: '(11) 99999-9999' })
  @IsOptional()
  @IsString()
  contactPhone?: string;

  @ApiPropertyOptional({ example: ['Mãe', 'Pai', 'Avó'] })
  @IsArray()
  @IsString({ each: true })
  @IsOptional()
  members?: string[];
}
