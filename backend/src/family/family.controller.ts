import { Controller, Get, Param, Post } from '@nestjs/common';

@Controller('family')
export class FamilyController {
  @Get()
  findAll() {
    return 'This action returns all families';
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    if (!id) {
      throw new Error('ID parameter is required');
    }
    return `This action returns a #${id} family`;
  }

  @Post()
  create() {
    return 'This action adds a new family';
  }
}
