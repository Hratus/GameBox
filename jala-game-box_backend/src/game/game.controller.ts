import { Body, Controller, Delete, Get, Post } from '@nestjs/common';
import { GameService } from './game.service';
import { CreateGameDto } from './dto/CreateGameDto';

@Controller('/game')
export class GameController {
    constructor(private readonly gameService: GameService) {}
    @Get()
    async returnGames(){
        return await this.gameService.ReturnAllGames;
    }

    @Post()
    async createNewGame(@Body() body: CreateGameDto){
        return await this.gameService.CreateGame(body);
    }

    @Delete()
    async deletGames(){
        return await this.gameService.DeletAall();
    }






}
