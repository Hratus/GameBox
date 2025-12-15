import {
    BadRequestException,
    Body,
    Controller,
    Delete, FileTypeValidator,
    Get,
    HttpStatus,
    MaxFileSizeValidator, Param,
    ParseFilePipe, ParseIntPipe, Patch,
    Post, Query,
    UploadedFile,
    UseInterceptors
} from '@nestjs/common';
import { GameService } from './game.service';
import { CreateGameDto } from './dto/CreateGameDto';
import { FileInterceptor } from "@nestjs/platform-express";
import { UpdateGameDto } from "./dto/UpdateGameDto";

@Controller('/game')
export class GameController {
    constructor(private readonly gameService: GameService) { }

    //Volta todos os jogos
    @Get()
    async returnGames() {
        return await this.gameService.returnAllGames();
    }

    //Cria um novo jogo
    @Post()
    async createNewGame(@Body() body: CreateGameDto) {
        return await this.gameService.createGame(body);
    }

    // Mostra o TOP 3 Jogos mais Bem avaliados
    @Get('destaques')
    async spotligthGames() {
        return await this.gameService.jogosEmDestaque();
    }


    ///Esse é o do upload das imagens
    @Post('upload')
    @UseInterceptors(FileInterceptor('file'))
    async uploadImage(
        @UploadedFile(
            new ParseFilePipe({
                validators: [
                    new MaxFileSizeValidator({ maxSize: 5 * 1024 * 1024 }), // 5mb
                    new FileTypeValidator({ fileType: '.(png|jpeg|jpg)' }),
                ],
            }),
        )
        file: Express.Multer.File,
    ) {
        return this.gameService.uploadImage(file);
    }
    //pega todas as urls: basta por game/images
    @Get('images')
    async getAllImages() {
        return await this.gameService.listAllImages();
    }

    //Deleta todos os jogos
    @Delete()
    async deletGames() {
        return await this.gameService.deleteAll();
    }
    //Pega um jogo por ID
    @Get(":id")
    async getGameById(
        @Param('id', ParseIntPipe) id: number
    ) {
        return this.gameService.findGameById(id)
    }

    //Buscador de jogos por nome
    @Get("/search/:name")
    async searchGameByName(@Param('name') name: string) {
        return await this.gameService.buscarJogoPorNome(name)
    }
    //atualiza um jogo
    @Patch(':id')
    async updateGame(
        @Param('id', ParseIntPipe) id: number,
        @Body() body: UpdateGameDto
    ) {
        return await this.gameService.update(id, body);
    }

    // rota deve ser usada /filtro?genero={NOME_DO_GENERO_DEVE_SER_MAIUSCULO}
    @Get('filtro')
    async findByGenre(@Query('genero') genero: string) {
        if (!genero) {
            throw new BadRequestException('Por favor, informe um gênero.');
        }


        return await this.gameService.buscarPorGenero(genero);

    }




}
