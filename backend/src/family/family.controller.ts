import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
  NotFoundException,
} from '@nestjs/common';
import { FamilyService } from './family.service';
import { CreateFamilyDto } from './dto/create-family.dto';
import { UpdateFamilyDto } from './dto/update-family.dto';
import { CreateChildDto } from './dto/create-child.dto';
import { UpdateChildDto } from './dto/update-child.dto';

@Controller('families')
export class FamilyController {
  constructor(private readonly familyService: FamilyService) {}

  @Post()
  async create(@Body() createFamilyDto: CreateFamilyDto) {
    const family = await this.familyService.create(createFamilyDto);
    return {
      status: 'success',
      data: family,
    };
  }

  @Get()
  async findAll() {
    const families = await this.familyService.findAll();
    return {
      status: 'success',
      data: families,
    };
  }

  @Get(':id')
  async findOne(@Param('id') id: string) {
    try {
      const family = await this.familyService.findOne(id);
      return {
        status: 'success',
        data: family,
      };
    } catch (error) {
      throw new NotFoundException(error.message);
    }
  }

  @Patch(':id')
  async update(
    @Param('id') id: string,
    @Body() updateFamilyDto: UpdateFamilyDto,
  ) {
    const family = await this.familyService.update(id, updateFamilyDto);
    return {
      status: 'success',
      data: family,
    };
  }

  @Delete(':id')
  async remove(@Param('id') id: string) {
    await this.familyService.remove(id);
    return {
      status: 'success',
      data: null,
    };
  }

  // Child-related endpoints
  @Post(':id/children')
  async createChild(
    @Param('id') id: string,
    @Body() createChildDto: CreateChildDto,
  ) {
    try {
      const child = await this.familyService.createChild(id, createChildDto);
      return {
        status: 'success',
        data: child,
      };
    } catch (error) {
      throw new NotFoundException(error.message);
    }
  }

  @Get(':id/children')
  async findAllChildren(@Param('id') id: string) {
    try {
      const children = await this.familyService.findAllChildren(id);
      return {
        status: 'success',
        data: children,
      };
    } catch (error) {
      throw new NotFoundException(error.message);
    }
  }

  @Get(':id/children/:childId')
  async findOneChild(
    @Param('id') id: string,
    @Param('childId') childId: string,
  ) {
    try {
      const child = await this.familyService.findOneChild(id, childId);
      return {
        status: 'success',
        data: child,
      };
    } catch (error) {
      throw new NotFoundException(error.message);
    }
  }

  @Patch(':id/children/:childId')
  async updateChild(
    @Param('id') id: string,
    @Param('childId') childId: string,
    @Body() updateChildDto: UpdateChildDto,
  ) {
    const child = await this.familyService.updateChild(
      id,
      childId,
      updateChildDto,
    );
    return {
      status: 'success',
      data: child,
    };
  }

  @Delete(':id/children/:childId')
  async removeChild(
    @Param('id') id: string,
    @Param('childId') childId: string,
  ) {
    await this.familyService.removeChild(id, childId);
    return {
      status: 'success',
      data: null,
    };
  }
}
