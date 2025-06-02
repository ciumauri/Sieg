import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Family } from './entities/family.entity';
import { CreateFamilyDto } from './dto/create-family.dto';
import { UpdateFamilyDto } from './dto/update-family.dto';

@Injectable()
export class FamilyService {
  constructor(
    @InjectRepository(Family)
    private readonly familyRepository: Repository<Family>,
  ) {}

  // CRUD Family
  async create(createFamilyDto: CreateFamilyDto): Promise<Family> {
    const family = this.familyRepository.create(createFamilyDto);
    return this.familyRepository.save(family);
  }

  async findAll(): Promise<Family[]> {
    return this.familyRepository.find({ relations: ['children'] });
  }

  async findOne(id: string): Promise<Family> {
    const family = await this.familyRepository.findOne({
      where: { id },
      relations: ['children'],
    });
    if (!family) throw new NotFoundException('Family not found');
    return family;
  }

  async update(id: string, updateFamilyDto: UpdateFamilyDto): Promise<Family> {
    const family = await this.findOne(id);
    Object.assign(family, updateFamilyDto);
    return this.familyRepository.save(family);
  }

  async remove(id: string): Promise<void> {
    const family = await this.findOne(id);
    await this.familyRepository.remove(family);
  }
}
