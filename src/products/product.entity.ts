import { Entity, Column, CreateDateColumn, UpdateDateColumn, PrimaryGeneratedColumn, OneToMany, ManyToOne, type Relation } from "typeorm"
import { currentStamp } from "../utils/constants.js";
import { ReviewsEntity } from "../reviews/reviews.entity.js";
import { UserEntity } from "../users/user.entity.js";


@Entity({ name: 'Products' })
export class ProductEntity {
    @PrimaryGeneratedColumn()
    id: number;
    @Column({ type: 'varchar', length: 150 })
    name: string;
    @Column()
    description: string;
    @Column({ type: 'float' })
    price: number;
    @CreateDateColumn({ type: "timestamp", default: () => currentStamp })
    createAt: Date;
    @UpdateDateColumn({ type: "timestamp", default: () => currentStamp, onUpdate: currentStamp })
    updateAt: Date;
    @OneToMany(() => ReviewsEntity, (review) => review.product)
    reviews: ReviewsEntity[]

    @ManyToOne(() => UserEntity , (user) => user.products)
    user : Relation<UserEntity>
}