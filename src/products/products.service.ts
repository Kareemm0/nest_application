import { Injectable, NotFoundException } from "@nestjs/common";
import { CreateProductsDto } from "./dtos/create-products.dto.js";
import { UpdateProductsDto } from "./dtos/update-product.dto.js";
import { UsersService } from "../users/users.service.js";

type Product = {
    id: number;
    name: string;
    price: number;
};

@Injectable()
export class ProductsService {
    constructor(private readonly usersService: UsersService) { }
    private products: Product[] =
        [
            { id: 1, name: "Product 1", price: 10.99 },
            { id: 2, name: "Product 2", price: 19.99 },
            { id: 3, name: "Product 3", price: 5.99 },
            { id: 4, name: "Product 4", price: 15.49 },
            { id: 5, name: "Product 5", price: 8.75 }

        ]

    public createProduct({ name, price }: CreateProductsDto) {
        const newProduct: Product = {
            id: this.products.length + 1,
            name: name,
            price: price
        }
        this.products.push(newProduct);
        return newProduct;
    }

    public getProducts() {
        const products = this.products;
        const users = this.usersService.getUsers();
        return {
            products,
            users
        };
    }

    public getProductById(id: number) {
        const product = this.products.find(p => p.id === id);
        if (!product) {
            throw new NotFoundException("Product not found", {
                description: `No product found with id ${id}`,
            });
        }
        return product;
    }

    public updateProduct(id: number, updateProductDto: UpdateProductsDto) {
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

    public deleteProduct(id: number) {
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