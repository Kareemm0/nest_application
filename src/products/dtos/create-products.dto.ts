import { IsNotEmpty, IsNumber, IsString, Max, MaxLength, Min, MinLength } from "class-validator";


export class CreateProductsDto {
    @IsString({message: "Name must be a string"})
    @IsNotEmpty({message: "Name is required"})
    @MinLength(3, {message: "Name must be at least 3 characters long"})
    @MaxLength(50, {message: "Name must be at most 50 characters long"})
    name: string;

    @IsNumber({},{message: "Price must be a number"})
    @IsNotEmpty({message: "Price is required"})
    @Min(0, {message: "Price must be greater than or equal to 0"})
    price: number;
}