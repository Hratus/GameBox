import {
  CanActivate,
  ExecutionContext,
  Injectable,
  UnauthorizedException,
} from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { InjectRepository } from '@nestjs/typeorm';
import { Request } from 'express';
import { User } from 'src/entities/user';
import { Repository } from 'typeorm';

type JwtPayload = { sub: number | string };

@Injectable()
export class AuthGuard implements CanActivate {
  constructor(
    @InjectRepository(User)
    private readonly userRepository: Repository<User>,
    private readonly jwtService: JwtService,
  ) {}

  async canActivate(context: ExecutionContext): Promise<boolean> {
    const request = context.switchToHttp().getRequest<Request>();
    const token = this.extractTokenFromHeader(request);

    if (!token) {
      throw new UnauthorizedException('Token não encontrado');
    }

    try {
      // ✅ CORREÇÃO 1: Atribuição segura com tipagem explícita para o payload
      const payload: JwtPayload = await this.jwtService.verifyAsync(token, {
        secret: process.env.JWT_SECRET_KEY,
      });

      // Garante que o ID do usuário seja do tipo correto para a busca no banco
      const userId = Number(payload.sub); 

      // Busca o usuário no banco usando o ID (payload.sub)
      const user = await this.userRepository.findOne({
        select: ['id'],
        where: { id: userId },
      });

      if (!user) {
        throw new UnauthorizedException('Usuário não encontrado');
      }

      // Anexa o objeto User limpo (com ID) ao Request
      request['user'] = user;
      return true;
    } catch (error: any) {
      throw new UnauthorizedException('Token inválido ou expirado');
    }
  }

  private extractTokenFromHeader(request: Request): string | undefined {
    const header = request.headers.authorization;
    if (!header) {
      return undefined;
    }
    const parts: string[] = header.split(' ');

    if (parts.length === 2 && parts[0] === 'Bearer') {
      return parts[1]; // O token é garantido como string
    }

    return undefined;
  }
}
