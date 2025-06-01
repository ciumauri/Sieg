import {
  Controller,
  Get,
  Post,
  Body,
  Param,
  Patch,
  Delete,
} from '@nestjs/common';

interface CreateFamilyDto {
  name: string;
}

@Controller('families')
export class FamilyController {
  private families: CreateFamilyDto[] = [];

  @Get()
  findAll() {
    return {
      message: 'Lista de famílias',
      data: this.families,
    };
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    const family = this.families[+id];
    if (!family) {
      return { message: `Família com id #${id} não encontrada` };
    }
    return { message: `Família encontrada`, data: family };
  }

  @Post()
  create(@Body() body: CreateFamilyDto) {
    this.families.push(body);
    return {
      message: 'Família criada com sucesso!',
      data: body,
    };
  }

  @Patch(':id')
  update(@Param('id') id: string, @Body() body: CreateFamilyDto) {
    return {
      message: `Atualização Família de id #${id}`,
      data: body,
    };
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return {
      message: `Deletada Família de id #${id}`,
    };
  }
}
