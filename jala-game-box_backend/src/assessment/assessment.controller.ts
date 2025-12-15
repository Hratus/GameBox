import {
  Controller,
  Post,
  Body,
  Req,
  UseGuards,
  UnauthorizedException,
  Get,
  Param,
  ParseIntPipe, Query // Adicionado para garantir que o ID é um número
} from '@nestjs/common';
import { AuthGuard } from 'src/auth/auth.guard';
import { AssessmentService } from './assessment.service';
import { CreateAssessmentDto } from './dto/CreateAssessmentDto';
import { Request } from 'express';


interface RequestWithUser extends Request {
  user: {
    id: number;
    email: string;
  }
}

@Controller('assessments')
export class AssessmentController {
  constructor(private readonly assessmentService: AssessmentService) { }

  @UseGuards(AuthGuard)
  @Post()
  async create(
    @Body() createAssessmentDto: CreateAssessmentDto,
    @Req() req: RequestWithUser,
  ) {
    const userId = req.user.id;
    console.log('User ID extraído do Token:', userId);
    return await this.assessmentService.createAssessment(
      userId,
      createAssessmentDto
    );
  }

  @Get()
  async findAll() {
    return await this.assessmentService.returnAllAsssessment();
  }
  @Get('avaliacao/:userId')
  async getUserAssessments(

    @Param('userId', ParseIntPipe) userId: number
  ) {

    return await this.assessmentService.returnJustAssessment(userId);
  }
  @Get('user/:id')
  async getCommentsByUser(@Param('id', ParseIntPipe) id: number) {
    return await this.assessmentService.findAssessmentsByUserId(id);
  }


  @Get('/:gameId')

  async getAssessmentsByGame(@Param('gameId', ParseIntPipe) gameId: number) {
    console.log('Buscando avaliações para Game ID:', gameId);
    return await this.assessmentService.findAssessmentsByGameId(gameId);
  }
  //rota de ordenação
  // melhores {GameId}?sort=melhores
  //piores {id}?sort=piores
  @Get('orderby/:gameId')
  async getAssessmentsbyRate(
    @Param('gameId', ParseIntPipe) gameId: number,
    @Query('sort') sort: string
  ) {
    return await this.assessmentService.ordenarPor(gameId, sort);
  }

}