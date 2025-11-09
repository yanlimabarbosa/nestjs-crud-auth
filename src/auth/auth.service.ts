import { Injectable } from '@nestjs/common';
import { UsersRepository } from './users-repository';
import { AuthCredentialsDto } from './dto/auth-credentials.dto';

@Injectable()
export class AuthService {
    constructor(private readonly usersRepository: UsersRepository) { }

    public async signUp(authCredentialsDto: AuthCredentialsDto): Promise<void> {
        const { username, password } = authCredentialsDto
        return this.usersRepository.createUser(username, password)
    }
}
