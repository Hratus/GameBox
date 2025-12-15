import { PartialType } from '@nestjs/mapped-types';
import { CreateGameDto } from './CreateGameDto';


export class UpdateGameDto extends PartialType(CreateGameDto) {}