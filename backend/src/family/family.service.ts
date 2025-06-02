import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Family } from './entities/family.entity';
import { Child } from './entities/child.entity';
import { CreateFamilyDto } from './dto/create-family.dto';
import { UpdateFamilyDto } from './dto/update-family.dto';
import { CreateChildDto } from './dto/create-child.dto';
import { UpdateChildDto } from './dto/update-child.dto';

@Injectable()
export class FamilyService {
  constructor(
    @InjectRepository(Family)
    private readonly familyRepository: Repository<Family>,

    @InjectRepository(Child)
    private readonly childRepository: Repository<Child>,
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

  // CRUD Child
  async createChild(
    familyId: string,
    createChildDto: CreateChildDto,
  ): Promise<Child> {
    const family = await this.findOne(familyId);
    const child = this.childRepository.create({ ...createChildDto, family });
    return this.childRepository.save(child);
  }

  async findAllChildren(familyId: string): Promise<Child[]> {
    return this.childRepository.find({
      where: { family: { id: familyId } },
    });
  }

  async findOneChild(familyId: string, childId: string): Promise<Child> {
    const child = await this.childRepository.findOne({
      where: { id: childId, family: { id: familyId } },
    });
    if (!child) throw new NotFoundException('Child not found');
    return child;
  }

  async updateChild(
    familyId: string,
    childId: string,
    updateChildDto: UpdateChildDto,
  ): Promise<Child> {
    const child = await this.findOneChild(familyId, childId);
    Object.assign(child, updateChildDto);
    return this.childRepository.save(child);
  }

  async removeChild(familyId: string, childId: string): Promise<void> {
    const child = await this.findOneChild(familyId, childId);
    await this.childRepository.remove(child);
  }
}
