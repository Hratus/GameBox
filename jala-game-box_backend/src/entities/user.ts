import {
  Entity,
  Column,
  PrimaryGeneratedColumn,
  DeleteDateColumn,
  UpdateDateColumn,
  CreateDateColumn,
  BeforeInsert,
  BeforeUpdate,
  OneToMany,
} from 'typeorm';
import { hashSync } from 'bcryptjs';
import { Assessment } from './assessment';
@Entity()
export class User {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  username: string;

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

  @BeforeInsert()
  @BeforeUpdate()
  hashPassword() {
    if (typeof this.password === 'string' && this.password.trim() !== '') {
      this.password = hashSync(this.password, 10);
    }
  }

  @OneToMany(() => Assessment, (assessment) => assessment.game)
  assessments: Assessment[];

  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;

  @DeleteDateColumn()
  deletedAt: Date;
}
