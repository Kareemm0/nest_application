import { Module } from '@nestjs/common';
import { UsersModule } from './users/users.module.js';
import { ReviewsModule } from './reviews/reviews.module.js';
import { ProductsModule } from './products/products.module.js';
import { TypeOrmModule } from '@nestjs/typeorm';


@Module({
  imports: [ProductsModule, ReviewsModule, UsersModule, TypeOrmModule.forRoot(
    {
      type: 'postgres',
      username: 'postgres',
      database : 'nestjs-app-db' , 
      password: 'P@ssw0rd',
      port: 5432,
      host: "localhost",
      synchronize: true, // only in dev mode 
      entities : [] , 


    })],
  providers: [],
})
export class AppModule { }
