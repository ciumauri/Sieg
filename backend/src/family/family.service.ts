import { HttpException, HttpStatus, Injectable } from '@nestjs/common';
import { CreateFamilyDto } from './dto/create-family.dto';
import { UpdateFamilyDto } from './dto/update-family.dto';
import { Family } from './entities/family.entity';

@Injectable()
export class FamilyService {
  private family: Family[] = [
    {
      id: 1,
      familyName: 'Smith',
      cep: '12345-678',
      address: '123 Elm Street',
      neighborhood: 'Downtown',
      createdAt: new Date(),
      updatedAt: new Date(),
    },
    {
      id: 2,
      familyName: 'Johnson',
      cep: '23456-789',
      address: '456 Oak Avenue',
      neighborhood: 'Uptown',
      createdAt: new Date(),
      updatedAt: new Date(),
    },
  ];

  create(createFamilyDto: CreateFamilyDto) {
    const newFamily: Family = {
      id: this.family.length + 1,
      ...createFamilyDto,
      createdAt: new Date(),
      updatedAt: new Date(),
    };
    this.family.push(newFamily);
    return newFamily;
  }

  findAll() {
    return this.family.map((family) => ({
      id: family.id,
      familyName: family.familyName,
      cep: family.cep,
      address: family.address,
      neighborhood: family.neighborhood,
      createdAt: family.createdAt,
      updatedAt: family.updatedAt,
    }));
  }

  findOne(id: number) {
    const family = this.family.find((family) => family.id === id);
    if (!family) {
      throw new HttpException('Family not found', HttpStatus.NOT_FOUND);
    }
    return family;
  }

  update(id: number, updateFamilyDto: UpdateFamilyDto) {
    const familyIndex = this.family.findIndex((family) => family.id === id);
    if (familyIndex > -1) {
      const updatedFamily = {
        ...this.family[familyIndex],
        ...updateFamilyDto,
        updatedAt: new Date(),
      };
      this.family[familyIndex] = updatedFamily;
      return updatedFamily;
    }
    return null;
  }

  remove(id: number) {
    const familyIndex = this.family.findIndex((family) => family.id === id);
    if (familyIndex > -1) {
      const removedFamily = this.family.splice(familyIndex, 1);
      return removedFamily[0];
    }
    return null;
  }
}
