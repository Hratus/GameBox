import { IsEmail, IsNotEmpty, IsString, MinLength } from 'class-validator';

export class SignInDto {
    @IsNotEmpty({ message: 'O username é obrigatório' })
    @IsEmail({}, { message: 'Por favor, forneça um username válido' })
    username: string;

    @IsNotEmpty({ message: 'A senha é obrigatória' })
    @IsString()
    @MinLength(6, { message: 'A senha deve ter pelo menos 6 caracteres' })
    password: string;
}