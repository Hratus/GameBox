// assessment/assessment.service.ts

import { Injectable, BadRequestException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository, DataSource } from 'typeorm';

import { Assessment } from 'src/entities/assessment';
import { Game } from 'src/entities/game';
import { CreateAssessmentDto } from './dto/CreateAssessmentDto';

@Injectable()
export class AssessmentService {
  constructor(
    @InjectRepository(Assessment)
    private assessmentRepository: Repository<Assessment>,
    @InjectRepository(Game)
    private gameRepository: Repository<Game>,
    private dataSource: DataSource, // Injetar o DataSource para Transações
  ) {}

  async createAssessment(
    userId: number,
    dto: CreateAssessmentDto,
  ): Promise<Assessment | null> {
    const { gameId, score, comment } = dto;
    console.log(dto, "aqui e o dtooooooooooooooooo")
    console.log('aqui e o idgame', gameId)

    const gameExist = await this.gameRepository.findOne({
        where: {id : gameId}
    })
    if (!gameExist) {
      throw new BadRequestException('Jogo não encontrado por favor tente um novo jogo.');
    }
    const existingAssessment = await this.assessmentRepository.findOne({
      where: {
        user: { id: userId },
        game: { id: gameId },
      },
    });

    if (existingAssessment) {
      // podemos colocar para atualizar o comentario
      throw new BadRequestException('Usuário já avaliou este jogo.');
    }

    await this.dataSource.transaction(async (transactionalEntityManager) => {
    
      const newAssessment = transactionalEntityManager.create(Assessment, {
        score: score,
        comment: comment,
        user: { id: userId },
        game: { id: gameId },
      });

      await transactionalEntityManager.save(newAssessment);
    });

    // Como retornamos dentro da transação, fazemos um novo find para retornar a avaliação completa
    return this.assessmentRepository.findOne({
      where: { user: { id: userId }, game: { id: gameId } },
      relations: ['user', 'game'],
    });
  }
  
}