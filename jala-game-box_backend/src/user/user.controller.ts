import { Body, Controller, Get, Post } from '@nestjs/common';
import { UserService } from './user.service';
import { CreateUserDto } from './dto/CreateUserDto';

@Controller('/user')
export class UserController {
  constructor(private readonly userService: UserService) {}
  @Get()
  async returnUsers() {
    return await this.userService.ReturneAllUsers();
  }
  @Post()
  async criarUser(@Body() body: CreateUserDto) {
    return await this.userService.CreateUser(body);
  }
}
