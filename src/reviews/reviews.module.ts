import { forwardRef, Module } from '@nestjs/common';
import { ReviewsController } from './reviews.controller.js';
import { ReviewsService } from './reviews.service.js';
import { UsersModule } from '../users/users.module.js';
import { ReviewsEntity } from './reviews.entity.js';
import { TypeOrmModule } from '@nestjs/typeorm';

@Module({
    controllers: [ReviewsController],
    providers: [ReviewsService],
    exports: [ReviewsService],
    imports: [forwardRef(() => UsersModule) , TypeOrmModule.forFeature([ReviewsEntity])],
})
export class ReviewsModule {}