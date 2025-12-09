import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Property } from 'src/entities/property.entity';
import { Repository } from 'typeorm';
import { CreatePropertyDto } from './dto/createPropertydto';
import { UpdatePropertyDto } from './dto/updateProperty.dto';
import { PaginationDto } from './dto/pagination.dto';
import { DEFAULT_PAGE_SIZE } from 'src/utils/constants';

@Injectable()
export class PropertyService {
    constructor(@InjectRepository(Property) private propertyRepo: Repository<Property>){}

    async findOne(id: number){
        const property = await this.propertyRepo.findOne({where: {id: id}})
        if(!property) throw new Error('Property not found')
        return property 
    }  
    async findAll(paginationDto: PaginationDto){
        return await this.propertyRepo.find({
            skip: paginationDto.skip,
            take: paginationDto.limit ?? DEFAULT_PAGE_SIZE
        })
    }
    async create(dto: CreatePropertyDto){
        return await this.propertyRepo.save(dto)
    }
    async update(id: number, dto: UpdatePropertyDto){
        const property = await this.propertyRepo.findOne({where: {id}})
        if(!property) throw new Error('Property not found')
        const updated = this.propertyRepo.merge(property, dto)
        return await this.propertyRepo.save(updated)
    }
    async delete(id: number){
        const property = await this.propertyRepo.findOne({where: {id}})
        if(!property) throw new Error('Property not found')
        return await this.propertyRepo.delete(id)
    }
    }
