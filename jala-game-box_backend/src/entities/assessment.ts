import {
  Entity,
  Column,
  PrimaryGeneratedColumn,
  DeleteDateColumn,
  UpdateDateColumn,
  CreateDateColumn,
  ManyToOne, // Adicionado para os relacionamentos
  JoinColumn, // Adicionado para especificar a coluna da FK
} from 'typeorm';

// Supondo que você tenha uma entidade User
import { User } from './user';
// Supondo que você tenha uma entidade Game
import { Game } from './game';

@Entity()
export class Assessment {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ name: 'score' }) // 'nivel' soa mais como um score/pontuação
  score: number;

  @Column()
  comment: string; // Corrigido de 'commnet' para 'comment'

  // --- RELACIONAMENTOS ---

  // Uma avaliação pertence a UM usuário
  @ManyToOne(() => User, (user) => user.assessments, {
    nullable: false, // Uma avaliação DEVE ter um usuário
  })
  @JoinColumn({ name: 'userId' }) // A coluna que armazena a FK será 'userId'
  user: User;

  // Uma avaliação pertence a UM jogo
  @ManyToOne(() => Game, (game) => game.assessments, {
    nullable: false, // Uma avaliação DEVE ter um jogo
  })
  @JoinColumn({ name: 'gameId' }) // A coluna que armazena a FK será 'gameId'
  game: Game;

  // --- DATAS E AUDITORIA ---

  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;

  @DeleteDateColumn()
  deletedAt: Date;
}
