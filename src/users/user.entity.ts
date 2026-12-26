import { Column, CreateDateColumn, Entity, OneToMany, PrimaryColumn, PrimaryGeneratedColumn, UpdateDateColumn } from "typeorm"
import { currentStamp } from "../utils/constants.js";
import { ProductEntity } from "../products/product.entity.js";
import { ReviewsEntity } from "../reviews/reviews.entity.js";
import { UserType } from "../utils/enums.js";



@Entity()
export class UserEntity {
    @PrimaryGeneratedColumn()
    id: number;
    @Column({ type: 'varchar', length: 150, nullable: true })
    userName: string;
    @Column({ type: 'varchar', length: 250, unique: true })
    email: string;
    @Column()
    password: string;
    @Column({type :"enum" , enum : UserType , default: UserType.NORMAL_USER})
    userType: UserType;
    @Column({default: false})
    isAccountVerified: boolean;
    @CreateDateColumn({ type: "timestamp", default: () => currentStamp })
    createAt: Date;
    @UpdateDateColumn({ type: "timestamp", default: () => currentStamp, onUpdate: currentStamp })
    updateAt: Date;

    @OneToMany(()=> ProductEntity , (products)=> products.user)
    products: ProductEntity[]

    @OneToMany(()=> ReviewsEntity , (reviews)=> reviews.user  )
    review: ReviewsEntity[]


}