import { Genero } from 'src/GearBox/EnumGeneros';
import { Plataformas } from 'src/GearBox/EnumPlataformas';
import {
  Entity,
  Column,
  PrimaryGeneratedColumn,
  DeleteDateColumn,
  UpdateDateColumn,
  CreateDateColumn,
  OneToMany,
  ManyToOne,
} from 'typeorm';
import { Assessment } from './assessment';
import {Catalogo} from "./catalogue";

@Entity()
export class Game{

@PrimaryGeneratedColumn()
  id: number;

  @Column()
  name: string;

  @Column({default: 'Sem sinopse definida'})
  sinopse: string;

  @Column({ default: '' })
  background_image: string;

  @Column({ type: 'numeric', precision: 3, scale: 1, default: 0 }) //
    media: number;

  @Column({ type: 'date', nullable: true }) // Mudado para 'date'
  data_lancamento: string;

  @Column({ default: 'Desconhecida' })
  desenvolvedora: string;

  @Column({
    type: 'enum',
    enum: Genero,
    array: true,
    default: [],
  })
  genero: Genero[];

  @Column({
    type: 'enum',
    enum: Plataformas,
    array: true, // Permite múltiplas plataformas
    default: []
  })
  plataformas: Plataformas[];

  //// RELACIONAMENTOS

  @OneToMany(() => Assessment, (assessment) => assessment.game)
  assessments: Assessment[];


  //liga jogo a catalogo
  @ManyToOne(() => Catalogo, (catalogo) => catalogo.jogos, { nullable: true })
  catalogo: Catalogo;

  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;

  @DeleteDateColumn()
  deletedAt: Date;


}