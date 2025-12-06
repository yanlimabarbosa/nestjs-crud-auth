import { IsNotEmpty, IsString, Length, Matches } from "class-validator"

export class SignUpDto {
    @IsNotEmpty()
    @IsString()
    @Length(4, 20)
    username: string

    @IsNotEmpty()
    @IsString()
    @Length(8, 32)
    @Matches(/((?=.*\d)|(?=.*\W+))(?![.\n])(?=.*[A-Z])(?=.*[a-z]).*$/, { message: 'password must contain at least 1 uppercase letter, 1 lowercase letter, and 1 number or special character' })
    password: string
}

