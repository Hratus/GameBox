import { IsNotEmpty, IsString, IsOptional, MaxLength } from 'class-validator';

export class CreateCatalogoDto {
    @IsNotEmpty({ message: 'O título do catálogo é obrigatório' })
    @IsString()
    @MaxLength(100, { message: 'O título não pode ter mais que 100 caracteres' })
    titulo: string;

    @IsOptional()
    @IsString()
    @MaxLength(500)
    descricao?: string;

}