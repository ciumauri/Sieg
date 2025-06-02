import { validate } from 'class-validator';
import { CreateFamilyDto } from './create-family.dto';

describe('CreateFamilyDto', () => {
  let dto: CreateFamilyDto;

  beforeEach(() => {
    dto = new CreateFamilyDto();
  });

  it('should be defined', () => {
    expect(dto).toBeDefined();
  });

  it('should validate required fields', async () => {
    dto.responsibleName = 'John Doe';
    dto.relationship = 'Father';
    dto.gender = 'Male';
    dto.cpf = '12345678900';
    dto.rg = '1234567';
    dto.profession = 'Engineer';
    dto.monthlyIncome = 5000;
    dto.phone = '11999999999';
    dto.maritalStatus = 'Married';
    dto.address = '123 Main St';

    const errors = await validate(dto);
    expect(errors.length).toBe(0);
  });

  it('should fail validation when required fields are missing', async () => {
    const errors = await validate(dto);
    expect(errors.length).toBeGreaterThan(0);
  });

  it('should validate optional fields', async () => {
    dto.responsibleName = 'John Doe';
    dto.relationship = 'Father';
    dto.gender = 'Male';
    dto.cpf = '12345678900';
    dto.rg = '1234567';
    dto.profession = 'Engineer';
    dto.monthlyIncome = 5000;
    dto.phone = '11999999999';
    dto.maritalStatus = 'Married';
    dto.address = '123 Main St';

    dto.nis = '12345678901';
    dto.voterTitle = '123456789012';

    const errors = await validate(dto);
    expect(errors.length).toBe(0);
  });

  it('should validate monthlyIncome as number', async () => {
    dto.responsibleName = 'John Doe';
    dto.relationship = 'Father';
    dto.gender = 'Male';
    dto.cpf = '12345678900';
    dto.rg = '1234567';
    dto.profession = 'Engineer';
    dto.monthlyIncome = 'not a number' as unknown as number;
    dto.phone = '11999999999';
    dto.maritalStatus = 'Married';
    dto.address = '123 Main St';

    const errors = await validate(dto);
    expect(errors.length).toBeGreaterThan(0);
    expect(errors[0].constraints).toHaveProperty('isNumber');
  });
});
