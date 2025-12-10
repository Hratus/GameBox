import { Module } from '@nestjs/common';
import { GameController } from './game.controller';
import { GameService } from './game.service';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Game } from 'src/entities/game';
import {Catalogo} from "../entities/catalogue";


@Module({
  imports: [
    TypeOrmModule.forFeature([Game, Catalogo])
  ],
  controllers: [GameController],
  providers: [GameService,],
  exports:[GameService],
})
export class GameModule {}
