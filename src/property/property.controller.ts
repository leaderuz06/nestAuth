import { Body, Controller, Delete, Get, HttpCode, Param, Patch, Post, Query, UsePipes, ValidationPipe } from '@nestjs/common';
import { PropertyService } from './property.service';
import { ParseIdPipe } from './pipes/parseIdPipe';
import { CreatePropertyDto } from './dto/createPropertydto';
import { UpdatePropertyDto } from './dto/updateProperty.dto';
import th from 'zod/v4/locales/th.js';
import { PaginationDto } from './dto/pagination.dto';


@Controller('property')
export class PropertyController {

    constructor(private readonly propertyService: PropertyService){}

    @Get()
    findAll(@Query() paginationDto: PaginationDto){
        return this.propertyService.findAll(paginationDto)
    }

    @Get(':id')
    findOne(@Param('id', ParseIdPipe) id){
        return this.propertyService.findOne(id)
    }
 
    @Post()
    create(@Body() dto: CreatePropertyDto){
        return this.propertyService.create(dto)
    }

    @Patch(':id')
    update(@Param('id', ParseIdPipe) id, @Body() dto: UpdatePropertyDto){
        return this.propertyService.update(id, dto)
    }

    @Delete(':id')
    delete(@Param('id', ParseIdPipe) id){
        return this.propertyService.delete(id)
    }
}


