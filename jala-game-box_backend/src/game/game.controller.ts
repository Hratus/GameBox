import {
    Body,
    Controller,
    Delete, FileTypeValidator,
    Get,
    HttpStatus,
    MaxFileSizeValidator, Param,
    ParseFilePipe, ParseIntPipe, Patch,
    Post,
    UploadedFile,
    UseInterceptors
} from '@nestjs/common';
import { GameService } from './game.service';
import { CreateGameDto } from './dto/CreateGameDto';
import {FileInterceptor} from "@nestjs/platform-express";
import {UpdateGameDto} from "./dto/UpdateGameDto";

@Controller('/game')
export class GameController {
    constructor(private readonly gameService: GameService) {}
    @Get()
    async returnGames(){
        return await this.gameService.returnAllGames();
    }

    @Post()
    async createNewGame(@Body() body: CreateGameDto){
        return await this.gameService.createGame(body);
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

    @Get(":id")
    async getGameById(
        @Param('id', ParseIntPipe) id: number
    ){
        return this.gameService.findGameById(id)
    }
   
    @Patch(':id')
    async updateGame(
        @Param('id', ParseIntPipe) id: number,
        @Body() body: UpdateGameDto
    ) {
        return await this.gameService.update(id, body);
    }



    @Delete()
    async deletGames(){
        return await this.gameService.deleteAll();
    }






}
