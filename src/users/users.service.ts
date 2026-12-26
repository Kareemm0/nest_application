import { forwardRef, Inject, Injectable } from "@nestjs/common";
import { ReviewsService } from "../reviews/reviews.service.js";
import type { WrapperType } from "../common/types/wrapper.type.js";


@Injectable()
export class UsersService {
    constructor(@Inject(forwardRef(() => ReviewsService)) 
    private reviewsService: WrapperType<ReviewsService>,)
    {}
  
    public getUsers() {
        return [
            { id: 1, name: "John Doe", email: "john@example.com" },
            { id: 2, name: "Jane Smith", email: "jane@example.com" },
            { id: 3, name: "Bob Johnson", email: "bob@example.com" }
        ]
    }
}
