import { Module } from '@nestjs/common';
import {TypeOrmModule} from "@nestjs/typeorm";
import {Catalogo} from "../entities/catalogue";
import {CatalogueService} from "./catalogue.service";
import {CatalogueController} from "./catalogue.controller";


@Module({imports: [TypeOrmModule.forFeature([Catalogo,])],
    controllers: [CatalogueController],
    providers: [CatalogueService],
    exports: [CatalogueService],})
export class CatalogueModule {

}
