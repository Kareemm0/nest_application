import { Column, CreateDateColumn, Entity, ManyToOne, OneToMany, PrimaryColumn, UpdateDateColumn } from "typeorm"
import { currentStamp } from "../utils/constants.js";
import { ProductEntity } from "../products/product.entity.js";
import { UserEntity } from "../users/user.entity.js";

@Entity({ name: "reviews" })
export class ReviewsEntity {
    @PrimaryColumn()
    id: number;
    @Column()
    rating: string;
    @Column()
    comment: string;
    @CreateDateColumn({ type: "timestamp", default: () => currentStamp })
    createAt: Date;
    @UpdateDateColumn({ type: "timestamp", default: () => currentStamp, onUpdate: currentStamp })
    updateAt: Date;

    @ManyToOne(() => ProductEntity, (product) => product.reviews)
    product: ProductEntity

    @ManyToOne(() => UserEntity, (user) => user.review)
    user: UserEntity
}