import { Controller, Get } from "@nestjs/common";

@Controller()
export class ProductsController {

    @Get("/api/products")
    public getProducts() {
        return [
            { id: 1, name: "Product 1", price: 10.99 },
            { id: 2, name: "Product 2", price: 19.99 },
            { id: 3, name: "Product 3", price: 5.99 },
            { id: 4, name: "Product 4", price: 15.49 },
            { id: 5, name: "Product 5", price: 8.75 }
        ]
    }
}