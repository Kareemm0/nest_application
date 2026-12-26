import { forwardRef, Inject, Injectable } from "@nestjs/common";
import { UsersService } from "../users/users.service.js";
import type { WrapperType } from "../common/types/wrapper.type.js";




@Injectable()
export class ReviewsService {
    constructor(
        @Inject(forwardRef(() => UsersService))
        private userService: WrapperType<UsersService>,
    ) { }
    
    public getReviews() {
        return [
            { id: 1, rating: 5, comment: "Great product!" },
            { id: 2, rating: 4, comment: "Good value for money." },
            { id: 3, rating: 3, comment: "Average quality." },
            { id: 4, rating: 2, comment: "Not satisfied with the product." },
            { id: 5, rating: 1, comment: "Poor quality and service." }
        ]
    }
}
