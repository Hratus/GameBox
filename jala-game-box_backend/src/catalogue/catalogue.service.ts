import {Body, Injectable, Post} from '@nestjs/common';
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
        const catalogue = await this.catalogoRepository.find();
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



}
