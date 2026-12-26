import { Body, Controller, Get, Post } from "@nestjs/common";
import { UsersService } from "./users.service.js";
import { RegisterDTO } from "./dto/register.dto.js";



@Controller("api/users")
export class UsersController {
    constructor(private readonly usersService: UsersService, ) { }

@Post("auth/register")
   public register(@Body() body : RegisterDTO){
    return this.usersService.register(body)
   }
}