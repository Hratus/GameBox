import { HttpException, HttpStatus, Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { User } from 'src/entities/user';
import { Repository } from 'typeorm';

import { CreateUserDto } from './dto/CreateUserDto';

@Injectable()
export class UserService {
  constructor(
    @InjectRepository(User) private userRepository: Repository<User>,
  ) {}
  async ReturneAllUsers() {
    const returnUsers = await this.userRepository.find({
      order: { id: 'ASC' },
    });
    return returnUsers;
  }
  async CreateUser(data: CreateUserDto) {
    //Verifica se o usuário já existe
    const userExist = await this.userRepository.findOne({
      where: [{ username: data.username }],
    });

    if (userExist) {
      throw new HttpException(
        `Esse usuário já existe.`,
        HttpStatus.BAD_REQUEST,
      );
    }

    try {
      //Cria o novo usuário com os dados fornecidos
      const newUser = this.userRepository.create({ ...data });

      await this.userRepository.save(newUser);

      return newUser; // Retorna o usuário criado
    } catch (e) {
      console.error(e);
      throw new HttpException(
        `Erro ao cadastrar usuário, tente novamente mais tarde.`,
        HttpStatus.BAD_REQUEST,
      );
    }
  }
}
