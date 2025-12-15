import {
    IsEnum,
    IsNotEmpty,
    IsNumber,
    IsString,
    IsOptional,
    IsArray,
    IsDateString,
    Min,
    Max, IsUrl
} from "class-validator";
import { Genero } from "src/GearBox/EnumGeneros";
import { Plataformas } from "src/GearBox/EnumPlataformas";

export class CreateGameDto {
    @IsNotEmpty()
    @IsString()
    name: string;

    @IsNotEmpty()
    @IsString()
    sinopse: string;

    @IsNotEmpty()
    @IsUrl()
    background_image: string;

    @IsNotEmpty()
    @IsNumber()
    @Min(0)
    @Max(5)
    media: number;

    @IsNotEmpty()
    @IsDateString()
    data_lancamento: string;

    @IsNotEmpty()
    @IsString()
    desenvolvedora: string;
    @IsNotEmpty()
    @IsArray()
    @IsEnum(Genero, {
        each: true,
        message: 'Gênero inválido. Opções: ACAO, RPG, ...'
    })
    genero: Genero[];


    @IsNotEmpty()
    @IsArray() // Valida que é uma lista
    @IsEnum(Plataformas, {
        each: true,
        message: 'Plataforma inválida. Opções: PS5, PC, XBOX...'
    })
    plataformas: Plataformas[];


    @IsOptional()
    @IsNumber()
    catalogoId?: number;
}