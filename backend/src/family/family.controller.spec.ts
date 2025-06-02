import { Test, TestingModule } from '@nestjs/testing';
import { FamilyController } from './family.controller';
import { FamilyService } from './family.service';
import { CreateFamilyDto } from './dto/create-family.dto';
import { CreateChildDto } from './dto/create-child.dto';
import { NotFoundException } from '@nestjs/common';

describe('FamilyController', () => {
  let controller: FamilyController;
  let service: FamilyService;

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
    address: '123 Main St',
    neighborhood: 'Downtown',
    city: 'São Paulo',
    school: 'School Name',
    grade: '5th Grade',
    shift: 'Morning',
    contactPhone: '11999999999',
    bloodType: 'O+',
    family: mockFamily,
  };

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [FamilyController],
      providers: [
        {
          provide: FamilyService,
          useValue: {
            create: jest.fn().mockResolvedValue(mockFamily),
            findAll: jest.fn().mockResolvedValue([mockFamily]),
            findOne: jest.fn().mockResolvedValue(mockFamily),
            update: jest.fn().mockResolvedValue(mockFamily),
            remove: jest.fn().mockResolvedValue(undefined),
            createChild: jest.fn().mockResolvedValue(mockChild),
            findAllChildren: jest.fn().mockResolvedValue([mockChild]),
            findOneChild: jest.fn().mockResolvedValue(mockChild),
            updateChild: jest.fn().mockResolvedValue(mockChild),
            removeChild: jest.fn().mockResolvedValue(undefined),
          },
        },
      ],
    }).compile();

    controller = module.get<FamilyController>(FamilyController);
    service = module.get<FamilyService>(FamilyService);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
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

      const result = await controller.create(createFamilyDto);
      expect(result).toEqual({
        status: 'success',
        data: mockFamily,
      });
    });
  });

  describe('findAll', () => {
    it('should return an array of families', async () => {
      const result = await controller.findAll();
      expect(result).toEqual({
        status: 'success',
        data: [mockFamily],
      });
    });
  });

  describe('findOne', () => {
    it('should return a family', async () => {
      const result = await controller.findOne(mockFamily.id);
      expect(result).toEqual({
        status: 'success',
        data: mockFamily,
      });
    });

    it('should handle not found error', async () => {
      jest
        .spyOn(service, 'findOne')
        .mockRejectedValueOnce(new NotFoundException());

      await expect(controller.findOne('non-existent-id')).rejects.toThrow(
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

      const result = await controller.createChild(
        mockFamily.id,
        createChildDto,
      );
      expect(result).toEqual({
        status: 'success',
        data: mockChild,
      });
    });

    it('should handle not found error', async () => {
      jest
        .spyOn(service, 'createChild')
        .mockRejectedValueOnce(new NotFoundException());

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
        controller.createChild('non-existent-id', createChildDto),
      ).rejects.toThrow(NotFoundException);
    });
  });

  describe('findAllChildren', () => {
    it('should return an array of children', async () => {
      const result = await controller.findAllChildren(mockFamily.id);
      expect(result).toEqual({
        status: 'success',
        data: [mockChild],
      });
    });

    it('should handle not found error', async () => {
      jest
        .spyOn(service, 'findAllChildren')
        .mockRejectedValueOnce(new NotFoundException());

      await expect(
        controller.findAllChildren('non-existent-id'),
      ).rejects.toThrow(NotFoundException);
    });
  });

  describe('findOneChild', () => {
    it('should return a child', async () => {
      const result = await controller.findOneChild(mockFamily.id, mockChild.id);
      expect(result).toEqual({
        status: 'success',
        data: mockChild,
      });
    });

    it('should handle not found error', async () => {
      jest
        .spyOn(service, 'findOneChild')
        .mockRejectedValueOnce(new NotFoundException());

      await expect(
        controller.findOneChild(mockFamily.id, 'non-existent-id'),
      ).rejects.toThrow(NotFoundException);
    });
  });
});
