import { Test, TestingModule } from '@nestjs/testing';
import { getRepositoryToken } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { FamilyService } from './family.service';
import { Family } from './entities/family.entity';
import { Child } from './entities/child.entity';
import { CreateFamilyDto } from './dto/create-family.dto';
import { CreateChildDto } from './dto/create-child.dto';
import { NotFoundException } from '@nestjs/common';

describe('FamilyService', () => {
  let service: FamilyService;
  let familyRepository: Repository<Family>;
  let childRepository: Repository<Child>;

  const mockFamily = {
    id: '123e4567-e89b-12d3-a456-426614174000',
    responsibleName: 'John Doe',
    relationship: 'Father',
    gender: 'Male',
    cpf: '12345678900',
    rg: '1234567',
    profession: 'Engineer',
    monthlyIncome: 5000,
    phone: '11999999999',
    maritalStatus: 'Married',
    address: '123 Main St',
    children: [],
  };

  const mockChild = {
    id: '123e4567-e89b-12d3-a456-426614174001',
    name: 'Jane Doe',
    birthDate: '2010-01-01T00:00:00.000Z',
    gender: 'Female',
    family: mockFamily,
  };

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        FamilyService,
        {
          provide: getRepositoryToken(Family),
          useValue: {
            create: jest.fn().mockImplementation((dto) => dto),
            save: jest
              .fn()
              .mockImplementation((entity) => Promise.resolve(entity)),
            find: jest.fn().mockResolvedValue([mockFamily]),
            findOne: jest.fn().mockImplementation((options) => {
              console.log('FIND ONE FAMILY OPTIONS:', options);
              if (options.where?.id === mockFamily.id) {
                return Promise.resolve(mockFamily);
              }
              return Promise.resolve(null);
            }),
            remove: jest.fn().mockResolvedValue(true),
          },
        },
        {
          provide: getRepositoryToken(Child),
          useValue: {
            create: jest.fn().mockImplementation((dto) => dto),
            save: jest
              .fn()
              .mockImplementation((entity) => Promise.resolve(entity)),
            find: jest.fn().mockResolvedValue([mockChild]),
            findOne: jest.fn().mockImplementation((options) => {
              if (options.where.id === mockChild.id) {
                return Promise.resolve(mockChild);
              }
              return Promise.resolve(null);
            }),
            remove: jest.fn().mockResolvedValue(true),
          },
        },
      ],
    }).compile();

    service = module.get<FamilyService>(FamilyService);
    familyRepository = module.get<Repository<Family>>(
      getRepositoryToken(Family),
    );
    childRepository = module.get<Repository<Child>>(getRepositoryToken(Child));
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });

  describe('create', () => {
    it('should create a family', async () => {
      const createFamilyDto: CreateFamilyDto = {
        responsibleName: 'John Doe',
        relationship: 'Father',
        gender: 'Male',
        cpf: '12345678900',
        rg: '1234567',
        profession: 'Engineer',
        monthlyIncome: 5000,
        phone: '11999999999',
        maritalStatus: 'Married',
        address: '123 Main St',
      };

      const result = await service.create(createFamilyDto);
      expect(result).toBeDefined();
      expect(result.responsibleName).toBe(createFamilyDto.responsibleName);
    });
  });

  describe('findAll', () => {
    it('should return an array of families', async () => {
      const result = await service.findAll();
      expect(result).toEqual([mockFamily]);
    });
  });

  describe('findOne', () => {
    it('should return a family', async () => {
      const result = await service.findOne(mockFamily.id);
      expect(result).toEqual(mockFamily);
    });

    it('should throw NotFoundException when family not found', async () => {
      await expect(service.findOne('non-existent-id')).rejects.toThrow(
        NotFoundException,
      );
    });
  });

  describe('createChild', () => {
    it('should create a child', async () => {
      const createChildDto: CreateChildDto = {
        name: 'Jane Doe',
        birthDate: '2010-01-01T00:00:00.000Z',
        gender: 'Female',
        address: '123 Main St',
        neighborhood: 'Downtown',
        city: 'São Paulo',
        school: 'School Name',
        grade: '5th Grade',
        shift: 'Morning',
        contactPhone: '11999999999',
        bloodType: 'O+',
      };

      const result = await service.createChild(mockFamily.id, createChildDto);
      expect(result).toBeDefined();
      expect(result.name).toBe(createChildDto.name);
    });

    it('should throw NotFoundException when family not found', async () => {
      const createChildDto: CreateChildDto = {
        name: 'Jane Doe',
        birthDate: '2010-01-01T00:00:00.000Z',
        gender: 'Female',
        address: '123 Main St',
        neighborhood: 'Downtown',
        city: 'São Paulo',
        school: 'School Name',
        grade: '5th Grade',
        shift: 'Morning',
        contactPhone: '11999999999',
        bloodType: 'O+',
      };

      await expect(
        service.createChild('non-existent-id', createChildDto),
      ).rejects.toThrow(NotFoundException);
    });
  });

  describe('findAllChildren', () => {
    it('should return an array of children', async () => {
      const result = await service.findAllChildren(mockFamily.id);
      expect(result).toEqual([mockChild]);
    });

    it('should throw NotFoundException when family not found', async () => {
      await expect(service.findAllChildren('non-existent-id')).rejects.toThrow(
        NotFoundException,
      );
    });
  });

  describe('findOneChild', () => {
    it('should return a child', async () => {
      const result = await service.findOneChild(mockFamily.id, mockChild.id);
      expect(result).toEqual(mockChild);
    });

    it('should throw NotFoundException when child not found', async () => {
      await expect(
        service.findOneChild(mockFamily.id, 'non-existent-id'),
      ).rejects.toThrow(NotFoundException);
    });
  });

  it('should call save on the family repository', async () => {
    const dto: CreateFamilyDto = {
      responsibleName: 'John Doe',
      relationship: 'Father',
      gender: 'Male',
      cpf: '12345678900',
      rg: '1234567',
      profession: 'Engineer',
      monthlyIncome: 5000,
      phone: '11999999999',
      maritalStatus: 'Married',
      address: '123 Main St',
    };

    await service.create(dto);
    expect(familyRepository.save).toHaveBeenCalledWith(
      expect.objectContaining(dto),
    );
  });

  it('should call save on the child repository', async () => {
    const createChildDto: CreateChildDto = {
      name: 'Jane Doe',
      birthDate: '2010-01-01T00:00:00.000Z',
      gender: 'Female',
      address: '123 Main St',
      neighborhood: 'Downtown',
      city: 'São Paulo',
      school: 'School Name',
      grade: '5th Grade',
      shift: 'Morning',
      contactPhone: '11999999999',
      bloodType: 'O+',
    };

    await service.createChild(mockFamily.id, createChildDto);

    expect(childRepository.save).toHaveBeenCalledWith(
      expect.objectContaining({
        ...createChildDto,
        family: mockFamily,
      }),
    );
  });

  it('should call findOne on the family repository', async () => {
    await service.findOne(mockFamily.id);
    expect(familyRepository.findOne).toHaveBeenCalledWith({
      where: { id: mockFamily.id },
      relations: ['children'],
    });
  });

  it('should call findOne on the child repository', async () => {
    await service.findOneChild(mockFamily.id, mockChild.id);
    expect(childRepository.findOne).toHaveBeenCalledWith({
      where: { id: mockChild.id, family: { id: mockFamily.id } },
    });
  });

  it('should call findAll on the family repository', async () => {
    await service.findAll();
    expect(familyRepository.find).toHaveBeenCalled();
  });

  it('should call findAll on the child repository', async () => {
    await service.findAllChildren(mockFamily.id);
    expect(childRepository.find).toHaveBeenCalledWith({
      where: { family: { id: mockFamily.id } },
    });
  });

  it('should call remove on the family repository', async () => {
    await service.remove(mockFamily.id);
    expect(familyRepository.remove).toHaveBeenCalledWith(mockFamily);
  });

  it('should call remove on the child repository', async () => {
    await service.removeChild(mockFamily.id, mockChild.id);
    expect(childRepository.remove).toHaveBeenCalledWith(mockChild);
  });

  it('should throw NotFoundException when removing a non-existent family', async () => {
    await expect(service.remove('non-existent-id')).rejects.toThrow(
      NotFoundException,
    );
  });

  it('should throw NotFoundException when removing a non-existent child', async () => {
    await expect(
      service.removeChild(mockFamily.id, 'non-existent-child-id'),
    ).rejects.toThrow(NotFoundException);
  });
  it('should throw NotFoundException when family not found during child removal', async () => {
    await expect(
      service.removeChild('non-existent-family-id', mockChild.id),
    ).rejects.toThrow(NotFoundException);
  });
  it('should throw NotFoundException when child not found during family removal', async () => {
    await expect(
      service.removeChild(mockFamily.id, 'non-existent-child-id'),
    ).rejects.toThrow(NotFoundException);
  });
});
