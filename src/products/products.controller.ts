import { Body, Controller, Get, Param, Post, NotFoundException, Put, Delete , ParseIntPipe , ValidationPipe } from "@nestjs/common";
import { CreateProductsDto } from "./dtos/create-products.dto.js";
import { UpdateProductsDto } from "./dtos/update-product.dto.js";

type Product = {
    id: number;
    name: string;
    price: number;
};

@Controller("/api/products")
export class ProductsController {

    private products: Product[] =
        [
            { id: 1, name: "Product 1", price: 10.99 },
            { id: 2, name: "Product 2", price: 19.99 },
            { id: 3, name: "Product 3", price: 5.99 },
            { id: 4, name: "Product 4", price: 15.49 },
            { id: 5, name: "Product 5", price: 8.75 }

        ]

    @Post("")
    public createProduct(@Body() body: CreateProductsDto) {
        const newProduct: Product = {
            id: this.products.length + 1,
            name: body.name,
            price: body.price
        }
        this.products.push(newProduct);
        return newProduct;
    }

    @Get()
    public getProducts() {
        return this.products;
    }

    @Get(":id")
    public getProductById(@Param("id" , ParseIntPipe) id: number) {
        const product = this.products.find(p => p.id === id);
        if (!product) {
            throw new NotFoundException("Product not found", {
                description: `No product found with id ${id}`,
            });
        }
        return product;
    }

    @Put(":id")
    public updateProduct(@Param("id" , ParseIntPipe) id: number, @Body() body: UpdateProductsDto) {
        const product = this.products.find(p => p.id === id);
        if (
            !product
        ) {
            throw new NotFoundException("Product not found", {
                description: `No product found with id ${id}`,
            });

        }
        return {
            "message": "Product updated successfully",
        };
    }


    @Delete(":id")
    public deleteProduct(@Param("id" , ParseIntPipe) id: number) {
        const product = this.products.find(p => p.id === id);
        if (!product) {
            throw new NotFoundException("Product not found", {
                description: `No product found with id ${id}`,
            });
        }
      
        return {
            "message": "Product deleted successfully",
        };
    }
}