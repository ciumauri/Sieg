import { IsString, IsNotEmpty } from 'class-validator';

export class CreateFamilyDto {
  @IsString()
  @IsNotEmpty()
  readonly familyName: string;

  @IsString()
  @IsNotEmpty()
  readonly cep: string;

  @IsString()
  @IsNotEmpty()
  readonly address: string;

  @IsString()
  @IsNotEmpty()
  readonly neighborhood: string;
}
