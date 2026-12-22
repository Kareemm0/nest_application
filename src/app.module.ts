import { Module } from '@nestjs/common';
import { UsersModule } from './users/users.module.js';
import { ReviewsModule } from './reviews/reviews.module.js';
import { ProductsModule } from './products/products.module.js';


@Module({
  imports: [ProductsModule, ReviewsModule, UsersModule],
  providers: [],
})
export class AppModule {}
