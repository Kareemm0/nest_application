import { Injectable, NotFoundException } from "@nestjs/common";
import { CreateProductsDto } from "./dtos/create-products.dto.js";
import { UpdateProductsDto } from "./dtos/update-product.dto.js";
import {Repository} from "typeorm"
import { ProductEntity } from "./product.entity.js";
import { InjectRepository } from "@nestjs/typeorm";



@Injectable()
export class ProductsService {
    constructor(
      @InjectRepository(ProductEntity)  private readonly productRepo: Repository<ProductEntity>) { }
    

    public async createProduct(dto: CreateProductsDto) {
      const newProduct = this.productRepo.create(dto) ; 
     return await this.productRepo.save(newProduct) ; 
    }

    public getProducts() {
       return this.productRepo.find() ; 
    }

    public async getProductById(id: number) {
      const product = await  this.productRepo.findOne({where:{id}})
      if(!product) {
        throw new NotFoundException("Product Not Found ")
      }
      return product ; 

    }

    public async updateProduct(id: number, updateProductDto: UpdateProductsDto) {
       const product = await this.getProductById(id) ; 
       product!.name = updateProductDto.name ?? product!.name;
       product!.description = updateProductDto.description ?? product!.description
       product!.price = updateProductDto.price ?? product!.price


       return this.productRepo.save(product ??{}) ; 
    }

    public async deleteProduct(id: number) {
          const product = await this.getProductById(id) ; 
          await this.productRepo.remove(product!) ;
          return {message: "product deleted successfully "} 
    }
}