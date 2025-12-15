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
    private dataSource: DataSource,
  ) { }

  async createAssessment(userId: number, dto: CreateAssessmentDto): Promise<Assessment> {
    const { gameId, score, comment } = dto;


    const game = await this.gameRepository.findOne({ where: { id: gameId } });

    if (!game) {
      throw new BadRequestException('Jogo não encontrado.');
    }


    const existingAssessment = await this.assessmentRepository.findOne({
      where: {
        user: { id: userId },
        game: { id: gameId },
      },
    });

    if (existingAssessment) {
      throw new BadRequestException('Você já avaliou este jogo.');
    }


    await this.dataSource.transaction(async (manager) => {


      const newAssessment = manager.create(Assessment, {
        score,
        comment,
        user: { id: userId },
        game: { id: gameId },
      });
      await manager.save(newAssessment);


      const { avg } = await manager
        .createQueryBuilder(Assessment, 'assessment')
        .select('AVG(assessment.score)', 'avg')
        .where('assessment.gameId = :gameId', { gameId })
        .getRawOne();


      const novaMedia = Number(avg).toFixed(1);

      await manager.update(Game, gameId, {
        media: parseFloat(novaMedia)
      });
    });

    return await this.assessmentRepository.findOneOrFail({
      where: { user: { id: userId }, game: { id: gameId } },
      relations: ['user', 'game'],
    });



  }

  async returnAllAsssessment() {
    return this.assessmentRepository.find();
  }


  async findAssessmentsByUserId(userId: number) {
    const comments = await this.assessmentRepository.find({

      where: {
        user: { id: userId }
      },

      relations: ['game'],

      order: { createdAt: 'DESC' }
    });

    return comments;
  }
  async findAssessmentsByGameId(gameId: number) {
    const assessments = await this.assessmentRepository.find({
      where: {
        game: { id: gameId },
      },
      relations: ['user', 'game'],
    });
    console.log(assessments)

    return assessments;
  }

  //Melhores avaliações
  async ordenarPor(gameId: number, ordenacao: string) {


    let orderOption: any = { createdAt: 'DESC' }; //Mais recentes primeiro

    if (ordenacao === 'melhores') {
      orderOption = { score: 'DESC' }; // 5.0 -> 0.0
    } else if (ordenacao === 'piores') {
      orderOption = { score: 'ASC' };  // 0.0 -> 5.0
    }

    return await this.assessmentRepository.find({
      where: {
        game: { id: gameId }
      },
      relations: ['user'], // Traz quem comenta
      order: orderOption,
    });
  }
  async returnJustAssessment(userId: number) {
    const avaliation = await this.assessmentRepository.find({
      where: {
        user: { id: userId }
      },
      relations: {
        game: true
      },
      select: {
        id: true,
        score: true,

        game: {
          id: true,
          name: true,
          background_image: true,
          genero: true
        }
      }




    })
    return avaliation;
  }
}
