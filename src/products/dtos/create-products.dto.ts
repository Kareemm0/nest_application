import { IsNotEmpty, IsNumber, isString, IsString, Max, MaxLength, Min, minLength, MinLength } from "class-validator";


export class CreateProductsDto {
    @IsString({ message: "Name must be a string" })
    @IsNotEmpty({ message: "Name is required" })
    @MinLength(3, { message: "Name must be at least 3 characters long" })
    @MaxLength(50, { message: "Name must be at most 50 characters long" })
    name: string;

    @IsString()
    @MinLength(5)
    description: string

    @IsNumber({}, { message: "Price must be a number" })
    @IsNotEmpty({ message: "Price is required" })
    @Min(0, { message: "Price must be greater than or equal to 0" })
    price: number;
}