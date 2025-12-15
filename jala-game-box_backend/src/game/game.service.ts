import {
    BadRequestException,
    Get,
    HttpException,
    HttpStatus,
    Injectable,
    NotFoundException,
    Query
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Game } from 'src/entities/game';
import { ArrayContains, ILike, Repository } from 'typeorm';
import { CreateGameDto } from './dto/CreateGameDto';
import { Catalogo } from '../entities/catalogue';
import { createClient, SupabaseClient } from "@supabase/supabase-js";
import 'multer';
import { UpdateGameDto } from "./dto/UpdateGameDto";
@Injectable()
export class GameService {
    private supabase: SupabaseClient;
    constructor(
        @InjectRepository(Game)
        private gameRepository: Repository<Game>,


        @InjectRepository(Catalogo)
        private catalogoRepository: Repository<Catalogo>,
    ) {
        this.supabase = createClient(
            process.env.SUPABASE_URL ?? '',
            process.env.SUPABASE_KEY ?? '',
        );
    }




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


    //upload aquuiiiii
    async uploadImage(file: Express.Multer.File) {

        const fileName = `game-${Date.now()}-${file.originalname}`;


        const { error } = await this.supabase.storage
            .from(process.env.SUPABASE_BUCKET ?? 'game-images')
            .upload(fileName, file.buffer, {
                contentType: file.mimetype,
                upsert: false,
            });

        if (error) {
            throw new BadRequestException('Erro ao fazer upload da imagem: ' + error.message);
        }

        //Pega a URL pública para retornar ao front-end
        const { data } = this.supabase.storage
            .from(process.env.SUPABASE_BUCKET ?? 'game-images')
            .getPublicUrl(fileName);

        return { url: data.publicUrl };
    }


    async listAllImages() {

        const { data: files, error } = await this.supabase.storage
            .from(process.env.SUPABASE_BUCKET ?? 'game-images')
            .list(''); // '' significa raiz da pasta

        if (error) {
            throw new BadRequestException('Erro ao listar imagens: ' + error.message);
        }


        const fileUrls = files.map((file) => {
            const { data } = this.supabase.storage
                .from(process.env.SUPABASE_BUCKET ?? 'game-images')
                .getPublicUrl(file.name);

            return {
                name: file.name,
                url: data.publicUrl
            };
        });

        return fileUrls;
    }

    async update(id: number, updateGameDto: UpdateGameDto) {

        const game = await this.gameRepository.findOne({ where: { id } });

        if (!game) {
            throw new NotFoundException(`Jogo com ID ${id} não encontrado`);
        }


        this.gameRepository.merge(game, updateGameDto);


        return await this.gameRepository.save(game);
    }

    async findGameById(id: number): Promise<Game> {
        const game = await this.gameRepository.findOne({
            where: { id },
            relations: ['catalogo'],
        });

        if (!game) {
            throw new NotFoundException(`Jogo com ID ${id} não encontrado.`);
        }

        return game;
    }

    async buscarJogoPorNome(nome: string) {

        return await this.gameRepository.find({
            where: {

                name: ILike(`%${nome}%`),
            },
            relations: ['catalogo'],
        });
    }

    async jogosEmDestaque() {
        return await this.gameRepository.find({

            order: {
                media: 'DESC',
            },

            take: 3,
        });
    }
    async buscarPorGenero(genero: string) {
        return await this.gameRepository.find({
            where: {
                genero: ArrayContains([genero])
            }
        });
    }

}