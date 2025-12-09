import {BadRequestException, Body, Injectable, Post} from '@nestjs/common';
import {InjectRepository} from "@nestjs/typeorm";
import {Repository} from "typeorm";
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

    async listarCatalogosComJogos() {
        return await this.catalogoRepository.find({

            relations: {
                jogos: true,
            },

            order: {
                titulo: 'ASC',
            },
        });
    }




    //novo- precisa ser em cascade com game
    async deletarTudo() {

        // você deve ter configurado { onDelete: 'CASCADE' } lá na entidade Jogo (@ManyToOne).
        return await this.catalogoRepository.clear();
    }


}
