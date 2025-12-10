import { HttpException, HttpStatus, Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Game } from 'src/entities/game';
import { Repository } from 'typeorm';
import { CreateGameDto } from './dto/CreateGameDto';
import { Catalogo } from '../entities/catalogue';

@Injectable()
export class GameService {
    constructor(
        @InjectRepository(Game)
        private gameRepository: Repository<Game>,


        @InjectRepository(Catalogo)
        private catalogoRepository: Repository<Catalogo>,
    ) {}


    async returnAllGames() {
        return await this.gameRepository.find({
            order: { id: 'ASC' },
            relations: ['catalogo'],
        });
    }

    //agora vincula ao catalogo
    async createGame(data: CreateGameDto) {

        const gameExist = await this.gameRepository.findOne({
            where: { name: data.name },
        });

        if (gameExist) {
            throw new HttpException('Este jogo já existe', HttpStatus.BAD_REQUEST);
        }


        const novoJogo = this.gameRepository.create({ ...data });


        if (data.catalogoId) {
            const catalogo = await this.catalogoRepository.findOneBy({ id: data.catalogoId });

            if (!catalogo) {
                throw new HttpException('Catálogo informado não existe', HttpStatus.NOT_FOUND);
            }

            novoJogo.catalogo = catalogo;
        }


        try {
            return await this.gameRepository.save(novoJogo);
        } catch (e) {
            console.error(e);
            throw new HttpException('Erro ao salvar jogo', HttpStatus.INTERNAL_SERVER_ERROR);
        }
    }

    async deleteAll() {

        await this.gameRepository.clear();
        return { message: "Todos os jogos foram deletados" };
    }

}