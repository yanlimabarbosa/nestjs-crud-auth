import { Injectable } from '@nestjs/common'
import { InjectRepository } from '@nestjs/typeorm'
import { Repository } from 'typeorm'
import { User } from './user.entity'

@Injectable()
export class UsersRepository {
  constructor(
    @InjectRepository(User)
    private readonly userRepository: Repository<User>
  ) {}

  public async createUser(username: string, password: string): Promise<void> {
    const user = this.userRepository.create({ username, password })
    await this.userRepository.save(user)
  }

  public async findOne(username: string): Promise<User | null> {
    return this.userRepository.findOne({ where: { username } })
  }
}
