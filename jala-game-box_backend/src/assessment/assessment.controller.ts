// assessment/assessment.controller.ts

import { Controller, Post, Body, Req, UseGuards, UnauthorizedException } from '@nestjs/common';
import { AuthGuard } from 'src/auth/auth.guard'; // Ou o caminho para o seu próprio JWT Guard
import { AssessmentService } from './assessment.service';
import { CreateAssessmentDto } from './dto/CreateAssessmentDto';

@Controller('/assessments')

@UseGuards(AuthGuard) 
export class AssessmentController {
  constructor(private readonly assessmentService: AssessmentService) {}
  
  @Post()
  async create(
    @Body() createAssessmentDto: CreateAssessmentDto,
    @Req() req) {
    const userId = req.user.id;

    return this.assessmentService.createAssessment(
      userId,
      createAssessmentDto
    );
  }
}
