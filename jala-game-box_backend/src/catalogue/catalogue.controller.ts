import {Body, Controller, Get, Post} from '@nestjs/common';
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

}
