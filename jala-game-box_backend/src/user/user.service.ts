import { HttpException, HttpStatus, Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { User } from 'src/entities/user';
import { Repository } from 'typeorm';
import * as bcrypt from 'bcryptjs';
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
     //Verifica se Username OU Email já existem
    const userExist = await this.userRepository.findOne({
      where: [
        { username: data.username },
        { email: data.email }
      ],
    });

    if (userExist) {
      throw new HttpException(
          `Usuário ou Email já cadastrados.`,
          HttpStatus.BAD_REQUEST,
      );
    }

    try {
      // Criptografa a senha
      const salt = await bcrypt.genSalt(10);
      const hashedPassword = await bcrypt.hash(data.password, salt);

      // 3. Cria o usuário substituindo a senha plana pelo hash
      const newUser = this.userRepository.create({
        ...data,
        password: hashedPassword
      });

      await this.userRepository.save(newUser);

      return newUser;
    } catch (e) {
      console.error(e);
      throw new HttpException(
          `Erro ao cadastrar usuário.`,
          HttpStatus.INTERNAL_SERVER_ERROR,
      );
    }
  }
  async deleteAllUsers() {

    await this.userRepository.createQueryBuilder()
        .delete()
        .execute();
    return { message: 'Todos os usuários foram deletados com sucesso.' };
  }

  async findOneByEmail(email: string) {
    return await this.userRepository.findOne({ where: { email } });
  }

}
