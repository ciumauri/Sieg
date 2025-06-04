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
import { ApiTags, ApiOperation, ApiResponse, ApiParam } from '@nestjs/swagger';

@ApiTags('Families')
@Controller('families')
export class FamilyController {
  constructor(private readonly familyService: FamilyService) {}

  // Family-related endpoints
  @Post()
  @ApiOperation({ summary: 'Create a new family' })
  @ApiResponse({
    status: 201,
    description: 'The family has been successfully created.',
  })
  @ApiResponse({ status: 400, description: 'Bad request.' })
  async create(@Body() createFamilyDto: CreateFamilyDto) {
    const family = await this.familyService.create(createFamilyDto);
    return {
      status: 'success',
      data: family,
    };
  }

  @Get()
  @ApiOperation({ summary: 'Get all families' })
  @ApiResponse({ status: 200, description: 'Return all families.' })
  @ApiResponse({ status: 404, description: 'Families not found.' })
  async findAll() {
    const families = await this.familyService.findAll();
    return {
      status: 'success',
      data: families,
    };
  }

  @Get(':id')
  @ApiOperation({ summary: 'Get a family by id' })
  @ApiParam({ name: 'id', description: 'Family ID' })
  @ApiResponse({ status: 200, description: 'Return the family.' })
  @ApiResponse({ status: 404, description: 'Family not found.' })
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
  @ApiOperation({ summary: 'Update a family' })
  @ApiParam({ name: 'id', description: 'Family ID' })
  @ApiResponse({
    status: 200,
    description: 'The family has been successfully updated.',
  })
  @ApiResponse({ status: 404, description: 'Family not found.' })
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
  @ApiOperation({ summary: 'Delete a family' })
  @ApiParam({ name: 'id', description: 'Family ID' })
  @ApiResponse({
    status: 200,
    description: 'The family has been successfully deleted.',
  })
  @ApiResponse({ status: 404, description: 'Family not found.' })
  async remove(@Param('id') id: string) {
    await this.familyService.remove(id);
    return {
      status: 'success',
      data: null,
    };
  }

  // Child-related endpoints
  @Post(':id/children')
  @ApiOperation({ summary: 'Create a new child for a family' })
  @ApiParam({ name: 'id', description: 'Family ID' })
  @ApiResponse({
    status: 201,
    description: 'The child has been successfully created.',
  })
  @ApiResponse({ status: 404, description: 'Family not found.' })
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
  @ApiOperation({ summary: 'Get all children of a family' })
  @ApiParam({ name: 'id', description: 'Family ID' })
  @ApiResponse({
    status: 200,
    description: 'Return all children of the family.',
  })
  @ApiResponse({ status: 404, description: 'Family not found.' })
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
  @ApiOperation({ summary: 'Get a child by id' })
  @ApiParam({ name: 'id', description: 'Family ID' })
  @ApiParam({ name: 'childId', description: 'Child ID' })
  @ApiResponse({ status: 200, description: 'Return the child.' })
  @ApiResponse({ status: 404, description: 'Child not found.' })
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
  @ApiOperation({ summary: 'Update a child' })
  @ApiParam({ name: 'id', description: 'Family ID' })
  @ApiParam({ name: 'childId', description: 'Child ID' })
  @ApiResponse({
    status: 200,
    description: 'The child has been successfully updated.',
  })
  @ApiResponse({ status: 404, description: 'Child not found.' })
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
  @ApiOperation({ summary: 'Delete a child' })
  @ApiParam({ name: 'id', description: 'Family ID' })
  @ApiParam({ name: 'childId', description: 'Child ID' })
  @ApiResponse({
    status: 200,
    description: 'The child has been successfully deleted.',
  })
  @ApiResponse({ status: 404, description: 'Child not found.' })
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
