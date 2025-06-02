import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
  HttpException,
  HttpStatus,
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
    try {
      const family = await this.familyService.create(createFamilyDto);
      return {
        status: 'success',
        data: family,
      };
    } catch (error) {
      throw new HttpException(
        {
          status: 'error',
          message: error.message,
        },
        HttpStatus.INTERNAL_SERVER_ERROR,
      );
    }
  }

  @Get()
  async findAll() {
    try {
      const families = await this.familyService.findAll();
      return {
        status: 'success',
        data: families,
      };
    } catch (error) {
      throw new HttpException(
        {
          status: 'error',
          message: error.message,
        },
        HttpStatus.INTERNAL_SERVER_ERROR,
      );
    }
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
      throw new HttpException(
        {
          status: 'error',
          message: error.message,
        },
        HttpStatus.NOT_FOUND,
      );
    }
  }

  @Patch(':id')
  async update(
    @Param('id') id: string,
    @Body() updateFamilyDto: UpdateFamilyDto,
  ) {
    try {
      const family = await this.familyService.update(id, updateFamilyDto);
      return {
        status: 'success',
        data: family,
      };
    } catch (error) {
      throw new HttpException(
        {
          status: 'error',
          message: error.message,
        },
        HttpStatus.INTERNAL_SERVER_ERROR,
      );
    }
  }

  @Delete(':id')
  async remove(@Param('id') id: string) {
    try {
      await this.familyService.remove(id);
      return {
        status: 'success',
        message: 'Family deleted successfully',
      };
    } catch (error) {
      throw new HttpException(
        {
          status: 'error',
          message: error.message,
        },
        HttpStatus.INTERNAL_SERVER_ERROR,
      );
    }
  }

  // Child-related endpoints
  @Post(':familyId/children')
  async createChild(
    @Param('familyId') familyId: string,
    @Body() createChildDto: CreateChildDto,
  ) {
    try {
      const child = await this.familyService.createChild(
        familyId,
        createChildDto,
      );
      return {
        status: 'success',
        data: child,
      };
    } catch (error) {
      throw new HttpException(
        {
          status: 'error',
          message: error.message,
        },
        HttpStatus.INTERNAL_SERVER_ERROR,
      );
    }
  }

  @Get(':familyId/children')
  async findAllChildren(@Param('familyId') familyId: string) {
    try {
      const children = await this.familyService.findAllChildren(familyId);
      return {
        status: 'success',
        data: children,
      };
    } catch (error) {
      throw new HttpException(
        {
          status: 'error',
          message: error.message,
        },
        HttpStatus.INTERNAL_SERVER_ERROR,
      );
    }
  }

  @Get(':familyId/children/:childId')
  async findOneChild(
    @Param('familyId') familyId: string,
    @Param('childId') childId: string,
  ) {
    try {
      const child = await this.familyService.findOneChild(familyId, childId);
      return {
        status: 'success',
        data: child,
      };
    } catch (error) {
      throw new HttpException(
        {
          status: 'error',
          message: error.message,
        },
        HttpStatus.NOT_FOUND,
      );
    }
  }

  @Patch(':familyId/children/:childId')
  async updateChild(
    @Param('familyId') familyId: string,
    @Param('childId') childId: string,
    @Body() updateChildDto: UpdateChildDto,
  ) {
    try {
      const child = await this.familyService.updateChild(
        familyId,
        childId,
        updateChildDto,
      );
      return {
        status: 'success',
        data: child,
      };
    } catch (error) {
      throw new HttpException(
        {
          status: 'error',
          message: error.message,
        },
        HttpStatus.INTERNAL_SERVER_ERROR,
      );
    }
  }

  @Delete(':familyId/children/:childId')
  async removeChild(
    @Param('familyId') familyId: string,
    @Param('childId') childId: string,
  ) {
    try {
      await this.familyService.removeChild(familyId, childId);
      return {
        status: 'success',
        message: 'Child deleted successfully',
      };
    } catch (error) {
      throw new HttpException(
        {
          status: 'error',
          message: error.message,
        },
        HttpStatus.INTERNAL_SERVER_ERROR,
      );
    }
  }
}
