import { Entity, Column, CreateDateColumn, UpdateDateColumn, PrimaryGeneratedColumn } from "typeorm"

const currentStamp =  'CURRENT_TIMESTAMP(6)' ; 

@Entity({name : 'Products'})
export class ProductEntity {
   @PrimaryGeneratedColumn()
    id: number;
    @Column({type: 'varchar' , length : 150})
    name: string;
    @Column()
    description: string;
    @Column({type :'float'})
    price: number;
    @CreateDateColumn({ type: "timestamp", default:() =>  currentStamp })
    createAt: Date;
    @UpdateDateColumn({ type: "timestamp", default:() => currentStamp, onUpdate: currentStamp })
    updateAt: Date;
}