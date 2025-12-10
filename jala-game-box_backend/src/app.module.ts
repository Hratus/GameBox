import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config'; // Lembre-se do ConfigModule!
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { DatabaseModule } from './database/database.module';
import { UserModule } from './user/user.module';
import { AuthModule } from './auth/auth.module';
import { GameModule } from './game/game.module';
import { AssessmentModule } from './assessment/assessment.module';
import { CatalogueModule } from './catalogue/catalogue.module'; // Importe apenas o Módulo

@Module({
  imports: [

    ConfigModule.forRoot({ isGlobal: true }),

    DatabaseModule,
    UserModule,
    AuthModule,
    GameModule,
    AssessmentModule,
    CatalogueModule,
  ],
  controllers: [AppController], // Removi o CatalogueController daqui
  providers: [AppService],       // Removi o CatalogueService daqui
})
export class AppModule {}