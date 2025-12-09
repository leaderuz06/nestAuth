import { Injectable } from '@nestjs/common';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';
import { InjectRepository } from '@nestjs/typeorm';
import { User } from 'src/entities/user.entity';
import { Repository } from 'typeorm';
import * as bcrypt from 'bcrypt'

@Injectable()
export class UserService {
  constructor(@InjectRepository(User) private userRepo: Repository<User>) {}

  async updateHashedRefreshToken(userId: number, hashedRefreshToken: string | null){
    return await this.userRepo.update({id: userId}, {hashedRefreshToken})
  }

  async create(dto: CreateUserDto) {
    const hashedPassword = await bcrypt.hash(dto.password, 12);
    const user = this.userRepo.create({
      ...dto,
      password: hashedPassword
    });
  
    return await this.userRepo.save(user);
  }
  

  async findByEmail(email: string){
    return await this.userRepo.findOne({where: {email}})
  }

  async findAll() {
    return await this.userRepo.find();
  }

  async findOne(id: number) {
    return this.userRepo.findOne({where: {id}, select: [ 'id', 'firstName', 'lastName', 'email', 'avatarUrl', 'hashedRefreshToken', 'role']});
  }

  update(id: number, updateUserDto: UpdateUserDto) {
    return `This action updates a #${id} user`;
  }

  remove(id: number) {
    return `This action removes a #${id} user`;
  }
}
