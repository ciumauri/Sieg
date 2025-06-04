import {
  IsString,
  IsNotEmpty,
  IsOptional,
  IsDateString,
  IsBoolean,
} from 'class-validator';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';

export class CreateChildDto {
  @ApiProperty({ example: 'João Silva' })
  @IsString()
  @IsNotEmpty()
  name: string;

  @ApiProperty({ example: '2010-01-01' })
  @IsDateString()
  @IsNotEmpty()
  birthDate: string;

  @ApiProperty({ example: 'Masculino' })
  @IsString()
  @IsNotEmpty()
  gender: string;

  @ApiPropertyOptional({ example: '123.456.789-00' })
  @IsString()
  @IsOptional()
  cpf?: string;

  @ApiPropertyOptional({ example: '12.345.678-9' })
  @IsString()
  @IsOptional()
  rg?: string;

  @ApiPropertyOptional({ example: '123456789' })
  @IsString()
  @IsOptional()
  nis?: string;

  @ApiPropertyOptional({ example: 'Título de Eleitor' })
  @IsString()
  @IsOptional()
  voterTitle?: string;

  @ApiPropertyOptional({ example: 'Escola Municipal' })
  @IsString()
  @IsOptional()
  school?: string;

  @ApiPropertyOptional({ example: '5º ano' })
  @IsString()
  @IsOptional()
  grade?: string;

  @ApiPropertyOptional({ example: 'Manhã' })
  @IsString()
  @IsOptional()
  shift?: string;

  @ApiPropertyOptional({ example: '(11) 99999-9999' })
  @IsString()
  @IsOptional()
  contactPhone?: string;

  @ApiPropertyOptional({ example: 'A+' })
  @IsString()
  @IsOptional()
  bloodType?: string;

  @ApiPropertyOptional({ example: true })
  @IsBoolean()
  @IsOptional()
  hasSpecialNeeds?: boolean;

  @ApiPropertyOptional({ example: 'TDAH' })
  @IsString()
  @IsOptional()
  specialNeeds?: string;

  @ApiPropertyOptional({ example: true })
  @IsBoolean()
  @IsOptional()
  hasMedicalReport?: boolean;

  @ApiPropertyOptional({ example: true })
  @IsBoolean()
  @IsOptional()
  takesMedication?: boolean;

  @ApiPropertyOptional({ example: 'Ritalina 10mg' })
  @IsString()
  @IsOptional()
  medicationUsage?: string;

  @ApiPropertyOptional({ example: 'Alergia a amendoim' })
  @IsString()
  @IsOptional()
  allergies?: string;
}
