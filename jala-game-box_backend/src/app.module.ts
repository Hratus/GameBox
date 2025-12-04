import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { DatabaseModule } from './database/database.module';
import { UserModule } from './user/user.module';
import { AuthModule } from './auth/auth.module';
import { GameModule } from './game/game.module';
import { AssessmentModule } from './assessment/assessment.module';
@Module({
  imports: [DatabaseModule, UserModule, AuthModule, GameModule, AssessmentModule],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
