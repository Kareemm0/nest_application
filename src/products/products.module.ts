import { Module } from '@nestjs/common';
import { ProductsController } from './products.controller.js';
import { ProductsService } from './products.service.js';
import { UsersModule } from '../users/users.module.js';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ProductEntity } from './product.entity.js';

@Module({
    controllers: [ProductsController],
    providers: [ProductsService],
    imports: [UsersModule , TypeOrmModule.forFeature([ProductEntity])],
})
export class ProductsModule { }