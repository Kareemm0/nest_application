import { Controller, Get } from "@nestjs/common";
import { ReviewsService } from "./reviews.service.js";
import { UsersController } from "../users/users.controller.js";
import { UsersService } from "../users/users.service.js";


@Controller()
export class ReviewsController {

    constructor(private readonly reviewsService: ReviewsService, private readonly userService: UsersService) { }

    @Get("/api/reviews")
    public getReviews() {
        return this.reviewsService.getReviews();
    }
}