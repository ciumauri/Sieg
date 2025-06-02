import { IsString, IsOptional, IsBoolean, IsDateString } from 'class-validator';

export class CreateChildDto {
  @IsString()
  name: string;

  @IsDateString()
  birthDate: Date;

  @IsString()
  gender: string;

  @IsOptional()
  @IsString()
  cpf?: string;

  @IsOptional()
  @IsString()
  rg?: string;

  @IsString()
  address: string;

  @IsString()
  neighborhood: string;

  @IsString()
  city: string;

  @IsString()
  school: string;

  @IsString()
  grade: string;

  @IsString()
  shift: string;

  @IsString()
  contactPhone: string;

  @IsString()
  bloodType: string;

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
