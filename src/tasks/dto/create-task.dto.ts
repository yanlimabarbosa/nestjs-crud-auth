import { IsNotEmpty, IsOptional, IsString, Length, MaxLength } from 'class-validator';

export class CreateTaskDto {
    @IsNotEmpty()
    @IsString()
    @Length(1, 255)
    title: string

    @IsOptional()
    @IsString()
    @MaxLength(1000)
    description?: string
}
