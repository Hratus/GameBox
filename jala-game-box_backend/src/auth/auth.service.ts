import { Injectable, UnauthorizedException } from '@nestjs/common';
import { AuthDto } from './dto/create-auth.dto';
import { User } from 'src/entities/user';
import { JwtService } from '@nestjs/jwt';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import * as bcrypt from 'bcryptjs';

@Injectable()
export class AuthService {
  constructor(
    @InjectRepository(User)
    private readonly userRespository: Repository<User>,
    private jwtService: JwtService,
  ) {}

  async signIn(authDto: AuthDto): Promise<{
    token: string;
  }> {
    try {
      console.log('chegou aqui');
      const user = await this.userRespository.findOne({
        where: {
          username: authDto.username,
        },
      });

      if(!user) {
        throw new UnauthorizedException('O usuário nao existe!');
      }

      const passwordMatch = await bcrypt.compare(authDto.password, user.password);

      if(!passwordMatch) {
        throw new UnauthorizedException('Senha incorreta');
      }

      const payload = {
        sub: user.id,
      };

      const token = this.jwtService.sign(payload, {
        secret: process.env.JWT_SECRET_KEY,
        expiresIn: '30m',
      });
      return {
        token,
      };
    } catch (error) {
      if (error instanceof UnauthorizedException) {
        throw error;
      }

      const errorMessage: string =
        error instanceof Error
          ? error.message
          : 'Ocorreu um erro desconhecido no servidor.';

      throw new UnauthorizedException(errorMessage, 'o erro é aqui');
    }
  }
}