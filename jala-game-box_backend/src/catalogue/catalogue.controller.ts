import {Body, Controller, Delete, Get, Param, Post} from '@nestjs/common';
import {GameService} from "../game/game.service";
import {CatalogueService} from "./catalogue.service";
import {CreateCatalogoDto} from "./dto/CreateCatalogoDto";

@Controller('/catalogue')
export class CatalogueController {
    constructor(private readonly catalogoService: CatalogueService) {}

    @Post()
    async create(@Body() createCatalogoDto: CreateCatalogoDto) {
        return await this.catalogoService.create(createCatalogoDto);
    }


    @Get()
    async showAll(){
        return await this.catalogoService.findAll();
    }
    //precisa ser em cascade com game
    @Delete()
    async deleteAll() {
        return await this.catalogoService.deletarTudo();
    }
    //aqui ele pega todos os jogos de 1 catlogo, so pasasr o titulo
    @Get('buscar/:titulo')
    async findCatalogoByTitulo(@Param('titulo') titulo: string) {
        return await this.catalogoService.listarJogosPorCatalogo(titulo);
    }

}
