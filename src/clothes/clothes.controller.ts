import { Body, Controller, Delete, Get, HttpCode, Param, ParseUUIDPipe, Patch, Post, Put, Query } from '@nestjs/common';
import { Public } from '../auth/decorators/public.decorator';
import { Roles } from '../auth/decorators/roles.decorator';
import { Role } from '../users/role.enum';
import { ClothesService } from './clothes.service';
import { CreateClothingDto } from './dto/create-clothing.dto';
import { UpdateClothingDto } from './dto/update-clothing.dto';
import { ListClothesQueryDto } from './dto/list-clothes-query.dto';

@Controller('clothes')
export class ClothesController {
  constructor(private readonly service: ClothesService) {}

  @Public()
  @Get()
  findAll(@Query() query: ListClothesQueryDto) {
    return this.service.findAll(query);
  }

  @Public()
  @Get(':id/aggregate')
  aggregate(@Param('id', ParseUUIDPipe) id: string) {
    return this.service.aggregate(id);
  }

  @Public()
  @Get(':id')
  findOne(@Param('id', ParseUUIDPipe) id: string) {
    return this.service.findOne(id);
  }

  @Roles(Role.ADMIN, Role.STYLIST)
  @Post()
  create(@Body() dto: CreateClothingDto) {
    return this.service.create(dto);
  }

  @Roles(Role.ADMIN, Role.STYLIST)
  @Post('transactional')
  transactional(@Body() dto: CreateClothingDto) {
    return this.service.create(dto);
  }

  @Roles(Role.ADMIN, Role.STYLIST)
  @Put(':id')
  replace(@Param('id', ParseUUIDPipe) id: string, @Body() dto: CreateClothingDto) {
    return this.service.replace(id, dto);
  }

  @Roles(Role.ADMIN, Role.STYLIST)
  @Patch(':id')
  update(@Param('id', ParseUUIDPipe) id: string, @Body() dto: UpdateClothingDto) {
    return this.service.update(id, dto);
  }

  @Roles(Role.ADMIN, Role.STYLIST)
  @Delete(':id')
  @HttpCode(204)
  remove(@Param('id', ParseUUIDPipe) id: string) {
    return this.service.remove(id);
  }
}
