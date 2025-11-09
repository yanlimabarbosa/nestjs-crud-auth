import { InjectRepository } from "@nestjs/typeorm";
import { User } from "./user.entity";
import { Repository } from "typeorm";
import { Injectable } from "@nestjs/common";

@Injectable()
export class UsersRepository {
    constructor(
        @InjectRepository(User)
        private readonly userRepository: Repository<User>
    ) { }

    public async createUser(username: string, password: string): Promise<void> {
        const user = this.userRepository.create({ username, password })
        await this.userRepository.save(user)
    }
}