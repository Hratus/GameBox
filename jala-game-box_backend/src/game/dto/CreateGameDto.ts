import { IsEnum, IsNotEmpty, IsNumber, IsString } from "class-validator";
import { Genero } from "src/GearBox/EnumGeneros";
import { Plataformas } from "src/GearBox/EnumPlataformas";

export class CreateGameDto{
    @IsNotEmpty()
    @IsString()
    name: string;

    @IsNotEmpty()
    @IsString()
    sinopse: string;

    @IsNotEmpty()
    @IsString()
    background_image: string;
    
    @IsNotEmpty()
    @IsNumber()  
    media: number;
    
    @IsNotEmpty()
    @IsString() 
    data_lancamento: string;

    @IsNotEmpty()
    @IsString()
    desenvolvedora: string;
    
    @IsEnum(Genero, { message:
         'ACAO, RPG, AVENTURA, FPS, INDIE, MULTIPLAYER, PLATAFORMA, HORROR, LUTA, CORRIDA, NARRATIVA, ESPORTES' })  
    genero: Genero;

    @IsEnum(Plataformas,{message:'PS5, PC, XBOX, SBOXS, PS4' })
    plataforma: Plataformas;


}