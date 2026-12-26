import { Controller, Get } from "@nestjs/common";
import { ReviewsService } from "./reviews.service.js";


@Controller()
export class ReviewsController {

    constructor(private readonly reviewsService: ReviewsService) { }

    @Get("/api/reviews")
    public getReviews() {
        return this.reviewsService.getReviews();
    }
}