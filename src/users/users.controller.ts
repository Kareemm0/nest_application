import { Controller, Get } from "@nestjs/common";
import { UsersService } from "./users.service.js";
import { ReviewsService } from "../reviews/reviews.service.js";



@Controller()
export class UsersController {
    constructor(private readonly usersService: UsersService, private readonly reviewService: ReviewsService) { }


    @Get("/api/users")
    public getUsers() {
        return this.usersService.getUsers();
    }
}