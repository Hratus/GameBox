import {BadRequestException, Body, Injectable, Post} from '@nestjs/common';
import {InjectRepository} from "@nestjs/typeorm";
import {ILike, Repository} from "typeorm";
import {Catalogo} from "../entities/catalogue";
import {CreateGameDto} from "../game/dto/CreateGameDto";
import {CreateCatalogoDto} from "./dto/CreateCatalogoDto";

@Injectable()
export class CatalogueService {
    constructor(
        @InjectRepository(Catalogo) private catalogoRepository: Repository<Catalogo>,
    ) {}

    async create(createCatalogoDto: CreateCatalogoDto) {
        const novoCatalogo = this.catalogoRepository.create(createCatalogoDto);
        return await this.catalogoRepository.save(novoCatalogo);
    }

    async findAll() {
        return await this.catalogoRepository.find();
    }

    //so chamar todos de titulo
    async listarJogosPorCatalogo(titulo: string) {

        const catalogo = await this.catalogoRepository.findOne({
            where: {
                titulo: titulo,
            },

            relations: {
                jogos: true,
            },

        });
        if (!catalogo) {
            // Você pode retornar null ou lançar um erro, depende da sua regra
            throw new Error('Catálogo não encontrado');
        }

        return catalogo;
    }

    //novo- precisa ser em cascade com game
    async deletarTudo() {

        // você deve ter configurado { onDelete: 'CASCADE' } lá na entidade Jogo (@ManyToOne).
        return await this.catalogoRepository.clear();
    }








}
