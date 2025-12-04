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
} from 'typeorm';
import { Assessment } from './assessment';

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

  @Column({ type: 'numeric', precision: 3, scale: 1 }) // Exemplo: 4.7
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
  plataforma: Plataformas;

  @OneToMany(() => Assessment, (assessment) => assessment.game)
  assessments: Assessment[];

  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;

  @DeleteDateColumn()
  deletedAt: Date;


}