import {
  Entity,
  Column,
  PrimaryGeneratedColumn,
  DeleteDateColumn,
  UpdateDateColumn,
  CreateDateColumn,
  ManyToOne, 
  JoinColumn, 
} from 'typeorm';


import { User } from './user';

import { Game } from './game';

@Entity()
export class Assessment {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ name: 'score' }) 
  score: number;

  @Column()
  comment: string; 

 

  
  @ManyToOne(() => User, (user) => user.assessments, {
    nullable: false,
    onDelete: 'CASCADE'
  })
  @JoinColumn({ name: 'userId' })
  user: User;

  
  @ManyToOne(() => Game, (game) => game.assessments, {
    nullable: false, 
  })
  @JoinColumn({ name: 'gameId' }) 
  game: Game;



  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;

  @DeleteDateColumn()
  deletedAt: Date;
}
