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
export class User {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ unique: true }) // Adicionei unique para evitar nomes duplicados
  username: string;

  @Column({ unique: true }) // Login geralmente precisa de email único
  email: string;

  @Column()
  password: string;

  @Column()
  firstName: string;

  @Column()
  lastName: string;

  @Column()
  nickname: string;

  @Column()
  tag: string;

  @Column()
  age: number;


  // A avaliação pertence ao User
  @OneToMany(() => Assessment, (assessment) => assessment.user)
  assessments: Assessment[];

  // --- REMOVIDO O HASH AUTOMÁTICO ---
  // Removemos o @BeforeInsert/hashPassword para evitar conflito
  // com o AuthService que já faz isso.

  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;

  @DeleteDateColumn()
  deletedAt: Date;
}