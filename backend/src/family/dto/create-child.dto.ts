import { IsString, IsOptional, IsBoolean, IsDateString } from 'class-validator';

export class CreateChildDto {
  @IsString()
  name: string;

  @IsDateString()
  birthDate: string;

  @IsString()
  gender: string;

  @IsOptional()
  @IsString()
  cpf?: string;

  @IsOptional()
  @IsString()
  rg?: string;

  @IsOptional()
  @IsString()
  address?: string;

  @IsOptional()
  @IsString()
  neighborhood?: string;

  @IsOptional()
  @IsString()
  city?: string;

  @IsOptional()
  @IsString()
  school?: string;

  @IsOptional()
  @IsString()
  grade?: string;

  @IsOptional()
  @IsString()
  shift?: string;

  @IsOptional()
  @IsString()
  contactPhone?: string;

  @IsOptional()
  @IsString()
  bloodType?: string;

  @IsOptional()
  @IsBoolean()
  hasSpecialNeeds?: boolean;

  @IsOptional()
  @IsString()
  specialNeeds?: string;

  @IsOptional()
  @IsBoolean()
  hasMedicalReport?: boolean;

  @IsOptional()
  @IsBoolean()
  takesMedication?: boolean;

  @IsOptional()
  @IsString()
  medicationUsage?: string;

  @IsOptional()
  @IsString()
  allergies?: string;
}
