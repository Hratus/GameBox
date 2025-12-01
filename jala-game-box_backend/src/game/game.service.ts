import { HttpException, HttpStatus, Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Game } from 'src/entities/game';
import { Repository } from 'typeorm';
import { CreateGameDto } from './dto/CreateGameDto';

@Injectable()
export class GameService {
    constructor(
        @InjectRepository(Game) private gameRepository: Repository<Game>,
      ) {}

      async ReturnAllGames(){
        const returnGames = await this.gameRepository.find({order:{id: 'ASC'}});
        return returnGames;
      }

      async CreateGame(data: CreateGameDto){
        const gameExist = await this.gameRepository.findOne({where:[{name: data.name}],});

        if(gameExist){
            throw new HttpException(
                'Este jogo já Existe',
                HttpStatus.BAD_REQUEST,
                
            );
        }
        try{
             const newGame = this.gameRepository.create({ ...data });
              await this.gameRepository.save(newGame);

                return newGame;
        } catch(e){
            console.error(e);
        throw new HttpException(
        `Erro ao cadastrar Jogo, tente novamente mais tarde.`,
        HttpStatus.BAD_REQUEST,
      );
        }
      }

      async DeletAall(){
        const deletGames = await this.gameRepository.clear();
        return {message: "Todos os jogos foram deletados"};
      }


}
