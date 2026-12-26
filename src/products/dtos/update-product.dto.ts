import { IsNotEmpty, IsNumber, IsOptional, IsString, Length, MaxLength, Min, MinLength } from "class-validator";

export class UpdateProductsDto {
    @IsString({ message: "Name must be a string" })
    @IsNotEmpty({ message: "Name is required" })
    @Length(50, 120)
    @IsOptional()
    name?: string;

    @IsString()
    @IsOptional()
    @MinLength(5)
    description?: string

    @IsNumber({}, { message: "Price must be a number" })
    @IsNotEmpty({ message: "Price is required" })
    @Min(0, { message: "Price must be greater than or equal to 0" })
    @IsOptional()
    price?: number;
}