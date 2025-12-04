import { Module } from '@nestjs/common';
import { AssessmentController } from './assessment.controller';
import { AssessmentService } from './assessment.service';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Assessment } from 'src/entities/assessment';
import { Game } from 'src/entities/game';
import { User } from 'src/entities/user';
import { UserModule } from 'src/user/user.module';
import { JwtModule } from '@nestjs/jwt';

@Module({
  imports: [
    TypeOrmModule.forFeature([
      Assessment, 
      Game, 
      User
          
    ]),
    UserModule,
    JwtModule
  ],
  controllers: [AssessmentController],
  providers: [AssessmentService]
})
export class AssessmentModule { }
