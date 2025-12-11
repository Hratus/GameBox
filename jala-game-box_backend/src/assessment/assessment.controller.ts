

import {
  Controller,
  Post,
  Body,
  Req,
  UseGuards,
  UnauthorizedException, Get, Param
} from '@nestjs/common';
import { AuthGuard } from 'src/auth/auth.guard';
import { AssessmentService } from './assessment.service';
import { CreateAssessmentDto } from './dto/CreateAssessmentDto';
import { Request } from 'express'; // Importante para tipagem


interface RequestWithUser extends Request {
  user: {
    id: number;
    email: string;

  }
}

@Controller('assessments')
export class AssessmentController {
  constructor(private readonly assessmentService: AssessmentService) {}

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

  @Get('user/:id')
  async getCommentsByUser(@Param('id') id: string) {

    return await this.assessmentService.findAssessmentsByUserId(+id);
  }
}