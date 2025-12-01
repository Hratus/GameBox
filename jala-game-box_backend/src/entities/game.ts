import { Genero } from 'src/GearBox/EnumGeneros';
import { Plataformas } from 'src/GearBox/EnumPlataformas';
import {
  Entity,
  Column,
  PrimaryGeneratedColumn,
  DeleteDateColumn,
  UpdateDateColumn,
  CreateDateColumn,
  BeforeInsert,
  BeforeUpdate,
} from 'typeorm';



@Entity()
export class Game{

@PrimaryGeneratedColumn()
  id: number;

  @Column()  
  name: string;

  @Column()
  sinopse: string;

  @Column()
  background_image: string;

  @Column()
  media: number;

  @Column()
  data_lancamento: string;

  @Column()
  desenvolvedora: string;

  @Column({type: 'enum',
    enum: Genero,
    default: Genero.ACAO
  })
  genero: Genero;

  @Column({type: 'enum',
    enum: Plataformas
  })
  plataforma: Plataformas

  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;

  @DeleteDateColumn()
  deletedAt: Date;


}