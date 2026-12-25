import { Body, Controller, Get, Param, Post, Put, Delete, ParseIntPipe, ValidationPipe } from "@nestjs/common";
import { CreateProductsDto } from "./dtos/create-products.dto.js";
import { UpdateProductsDto } from "./dtos/update-product.dto.js";
import { ProductsService } from "./products.service.js";

@Controller("/api/products")
export class ProductsController {

   
    constructor( private readonly productsService: ProductsService) {
       
    }



    @Post("")
    public createProduct(@Body() body: CreateProductsDto) {
        return this.productsService.createProduct(body);
    }

    @Get()
    public getProducts() {
        return this.productsService.getProducts();

    }

    @Get(":id")
    public getProductById(@Param("id", ParseIntPipe) id: number) {
        return this.productsService.getProductById(id);
    }

    @Put(":id")
    public updateProduct(@Param("id", ParseIntPipe) id: number, @Body() body: UpdateProductsDto) {
        return this.productsService.updateProduct(id, body);
    }


    @Delete(":id")
    public deleteProduct(@Param("id", ParseIntPipe) id: number) {
        return this.productsService.deleteProduct(id);
    }
}