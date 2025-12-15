import { Injectable, UnauthorizedException, BadRequestException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import * as bcrypt from 'bcryptjs';
import { User } from 'src/entities/user';
import { CreateUserDto } from '../user/dto/CreateUserDto';
import { SignInDto } from './dto/SignInDto';


import { UserService } from '../user/user.service';

@Injectable()
export class AuthService {
  constructor(
      @InjectRepository(User)
      private readonly userRepository: Repository<User>,
      private jwtService: JwtService,
      private usersService: UserService,
  ) {
  }

  // - LOGIN (SIGN IN)
  async signIn(signInDto: SignInDto): Promise<{ token: string, user:{} }> {
    try {
      const user = await this.userRepository.findOne({
        where: {
          username: signInDto.username,
        },
      });


      if (!user) {
        throw new UnauthorizedException('Usuário ou senha incorretos');
      }


      const passwordMatch = await bcrypt.compare(signInDto.password, user.password);

      if (!passwordMatch) {
        throw new UnauthorizedException('Usuário ou senha incorretos');
      }


      const payload = {sub: user.id, username: user.username};

      const token = this.jwtService.sign(payload, {
        secret: process.env.JWT_SECRET_KEY,
        expiresIn: '30m',
      });

      return {token, user};

    } catch (error) {
      if (error instanceof UnauthorizedException) {
        throw error;
      }

      console.error(error);
      throw new UnauthorizedException('Erro ao realizar login');
    }
  }


  async signUp(createUserDto: CreateUserDto) {

    return this.usersService.CreateUser(createUserDto);
  }
}