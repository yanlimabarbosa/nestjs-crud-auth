import { ConflictException, Injectable, InternalServerErrorException, UnauthorizedException } from '@nestjs/common';
import { UsersRepository } from './users-repository';
import { SignUpDto } from './dto/sign-up.dto';
import { SignInDto } from './dto/sign-in.dto';
import { ERROR_CODE } from './error-code.enum';
import * as bcrypt from 'bcrypt';
import { JwtService } from '@nestjs/jwt';
import { JwtPayload } from './jwt-payload.interface';

@Injectable()
export class AuthService {
    constructor(
        private readonly usersRepository: UsersRepository,
        private readonly jwtService: JwtService
    ) { }

    public async signUp(signUpDto: SignUpDto): Promise<void> {
        const { username, password } = signUpDto

        const salt = await bcrypt.genSalt()
        const hashedPassword = await bcrypt.hash(password, salt)

        try {
            return await this.usersRepository.createUser(username, hashedPassword)
        } catch (error) {
            if (error.code === ERROR_CODE.UNIQUE_VIOLATION) {
                throw new ConflictException('Username already exists')
            } else {
                throw new InternalServerErrorException('An error occurred while creating user')
            }
        }
    }

    public async signIn(signInDto: SignInDto): Promise<{ accessToken: string }> {
        const { username, password } = signInDto

        const user = await this.usersRepository.findOne(username)
        if (user && (await bcrypt.compare(password, user.password))) {
            const payload: JwtPayload = { username }
            const accessToken = await this.jwtService.sign(payload)
            return { accessToken }

        } else {
            throw new UnauthorizedException('Please check your login credentials')
        }
    }
}
