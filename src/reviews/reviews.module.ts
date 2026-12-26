import {  Module } from '@nestjs/common';
import { ReviewsController } from './reviews.controller.js';
import { ReviewsService } from './reviews.service.js';
import { ReviewsEntity } from './reviews.entity.js';
import { TypeOrmModule } from '@nestjs/typeorm';

@Module({
    controllers: [ReviewsController],
    providers: [ReviewsService],

    imports: [ TypeOrmModule.forFeature([ReviewsEntity])],
})
export class ReviewsModule {}