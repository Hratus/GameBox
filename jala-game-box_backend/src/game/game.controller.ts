import { Body, Controller, Delete, Get, Post } from '@nestjs/common';
import { GameService } from './game.service';
import { CreateGameDto } from './dto/CreateGameDto';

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

    @Delete()
    async deletGames(){
        return await this.gameService.deleteAll();
    }






}
