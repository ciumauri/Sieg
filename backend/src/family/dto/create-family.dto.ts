import { IsString, IsOptional, IsNumber, IsNotEmpty } from 'class-validator';

export class CreateFamilyDto {
  @IsString()
  @IsNotEmpty()
  responsibleName: string;

  @IsString()
  @IsNotEmpty()
  relationship: string;

  @IsString()
  gender: string;

  @IsString()
  cpf: string;

  @IsString()
  rg: string;

  @IsString()
  profession: string;

  @IsNumber()
  monthlyIncome: number;

  @IsString()
  phone: string;

  @IsOptional()
  @IsString()
  nis?: string;

  @IsOptional()
  @IsString()
  voterTitle?: string;

  @IsString()
  maritalStatus: string;

  @IsString()
  address: string;
}
