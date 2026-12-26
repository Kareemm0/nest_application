import { Module } from '@nestjs/common';
import { UsersModule } from './users/users.module.js';
import { ReviewsModule } from './reviews/reviews.module.js';
import { ProductsModule } from './products/products.module.js';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ProductEntity } from './products/product.entity.js';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { ReviewsEntity } from './reviews/reviews.entity.js';
import { UserEntity } from './users/user.entity.js';


@Module({
  imports: [ProductsModule, ReviewsModule, UsersModule, TypeOrmModule.forRootAsync(
    {
      inject: [ConfigService],
      useFactory: (config: ConfigService) => {
        return {
          type: "postgres",
          username: config.get<string>("DB_USERNAME"),
          database:config.get<string>("DB_DATABASE"),
          password: config.get<string>("DB_PASSWORD"),
          port: config.get<number>("DB_PORT"),
          host: "localhost",
          synchronize: process.env.NODE_ENV !== "prod",
          entities: [ProductEntity , ReviewsEntity , UserEntity],

        }
      }
    }
  ), ConfigModule.forRoot({
    isGlobal: true,
    envFilePath: `.env.${process.env.NODE_ENV}`
  })],
  providers: [],
})
export class AppModule { }
