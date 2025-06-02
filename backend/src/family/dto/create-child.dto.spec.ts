import { validate } from 'class-validator';
import { CreateChildDto } from './create-child.dto';

describe('CreateChildDto', () => {
  let dto: CreateChildDto;

  beforeEach(() => {
    dto = new CreateChildDto();
  });

  it('should be defined', () => {
    expect(dto).toBeDefined();
  });

  it('should validate required fields', async () => {
    dto.name = 'Jane Doe';
    dto.birthDate = '2010-01-01T00:00:00.000Z';
    dto.gender = 'Female';

    const errors = await validate(dto);
    expect(errors.length).toBe(0);
  });

  it('should fail validation when required fields are missing', async () => {
    const errors = await validate(dto);
    expect(errors.length).toBeGreaterThan(0);
  });

  it('should validate optional fields', async () => {
    dto.name = 'Jane Doe';
    dto.birthDate = '2010-01-01T00:00:00.000Z';
    dto.gender = 'Female';

    dto.cpf = '12345678900';
    dto.rg = '1234567';
    dto.address = '123 Main St';
    dto.neighborhood = 'Downtown';
    dto.city = 'São Paulo';
    dto.school = 'School Name';
    dto.grade = '5th Grade';
    dto.shift = 'Morning';
    dto.contactPhone = '11999999999';
    dto.bloodType = 'O+';
    dto.hasSpecialNeeds = true;
    dto.specialNeeds = 'ADHD';
    dto.hasMedicalReport = true;
    dto.takesMedication = true;
    dto.medicationUsage = 'Daily';
    dto.allergies = 'Peanuts';

    const errors = await validate(dto);
    expect(errors.length).toBe(0);
  });

  it('should validate birthDate as Date', async () => {
    dto.name = 'Jane Doe';
    dto.birthDate = 'not a date';
    dto.gender = 'Female';

    const errors = await validate(dto);
    expect(errors.length).toBeGreaterThan(0);
    expect(errors[0].constraints).toHaveProperty('isDateString');
  });

  it('should validate boolean fields', async () => {
    dto.name = 'Jane Doe';
    dto.birthDate = '2010-01-01T00:00:00.000Z';
    dto.gender = 'Female';

    dto.hasSpecialNeeds = 'not a boolean' as unknown as boolean;
    dto.hasMedicalReport = 'not a boolean' as unknown as boolean;
    dto.takesMedication = 'not a boolean' as unknown as boolean;

    const errors = await validate(dto);
    expect(errors.length).toBeGreaterThan(0);
    expect(errors[0].constraints).toHaveProperty('isBoolean');
  });
});
