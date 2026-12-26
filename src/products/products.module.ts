import { Module } from '@nestjs/common';
import { ProductsController } from './products.controller.js';
import { ProductsService } from './products.service.js';
import { UsersModule } from '../users/users.module.js';

@Module({
    controllers: [ProductsController],
    providers: [ProductsService],
    imports: [UsersModule],
})
export class ProductsModule { }