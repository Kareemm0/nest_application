import { BadRequestException, Injectable } from "@nestjs/common";
import { RegisterDTO } from "./dto/register.dto.js";
import { UserEntity } from "./user.entity.js";
import { InjectRepository } from "@nestjs/typeorm";
import { Repository } from "typeorm"
import * as bcrypt from 'bcryptjs'



@Injectable()
export class UsersService {
    constructor(@InjectRepository(UserEntity) private readonly repo: Repository<UserEntity>) { }

    public async register(dto: RegisterDTO) {
        const { email, password, userName } = dto
        const userFromDB = await this.repo.findOne({ where: { email } })
        if (userFromDB) {
            throw new BadRequestException("User Aleardy Exsist")
        }
        const slat = await bcrypt.genSalt(10)
        const hashPassword = await bcrypt.hash(password, slat)


        let newUser = this.repo.create({
            email, password: hashPassword,userName,  
        });
        newUser =  await this.repo.save(newUser) ; 

        return newUser ; 
    }
}
