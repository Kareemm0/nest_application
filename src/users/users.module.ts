import {  Module } from '@nestjs/common';
import { UsersController } from './users.controller.js';
import { UsersService } from './users.service.js';
import { UserEntity } from './user.entity.js';
import { TypeOrmModule } from '@nestjs/typeorm';

@Module({
    controllers: [UsersController],
    providers: [UsersService],
    imports: [ TypeOrmModule.forFeature([UserEntity])],
   
   
})
export class UsersModule { }