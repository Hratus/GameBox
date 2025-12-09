import {
    Body,
    Controller,
    Delete, FileTypeValidator,
    Get,
    MaxFileSizeValidator,
    ParseFilePipe,
    Post,
    UploadedFile,
    UseInterceptors
} from '@nestjs/common';
import { GameService } from './game.service';
import { CreateGameDto } from './dto/CreateGameDto';
import {FileInterceptor} from "@nestjs/platform-express";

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
    ///Esse é o do upload
    @Post('upload')
    @UseInterceptors(FileInterceptor('file'))
    async uploadImage(
        @UploadedFile(
            new ParseFilePipe({
                validators: [
                    new MaxFileSizeValidator({ maxSize: 5 * 1024 * 1024 }),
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



    @Delete()
    async deletGames(){
        return await this.gameService.deleteAll();
    }






}
