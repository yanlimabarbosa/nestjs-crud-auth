import { IsNotEmpty, IsString, Length } from "class-validator"

export class AuthCredentialsDto {
    @IsNotEmpty()
    @IsString()
    @Length(1, 255)
    username: string

    @IsNotEmpty()
    @IsString()
    @Length(1, 255)
    password: string
}