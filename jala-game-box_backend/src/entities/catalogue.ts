import {Column, Entity, OneToMany, PrimaryGeneratedColumn} from "typeorm";
import {Game} from "./game";


@Entity()
export class Catalogo {
    @PrimaryGeneratedColumn() // Mantendo number igual ao seu Game
    id: number;

    @Column()
    titulo: string; // ex todos os jogos

    @Column({ nullable: true })
    descricao: string;


    @OneToMany(() => Game, (game) => game.catalogo, { cascade: true })
    jogos: Game[];
}