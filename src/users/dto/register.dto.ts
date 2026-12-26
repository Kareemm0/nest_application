import { IsEmail, IsNotEmpty, IsOptional, IsString, Length, MaxLength } from "class-validator"

export class RegisterDTO{
    @IsEmail()
    @MaxLength(250)
    @IsNotEmpty()
    email: string;

    @IsString()
    @MaxLength(250)
    @IsNotEmpty()
    password: string;

    @IsOptional()
    @IsString()
    @Length(2,150)
    userName: string;
}