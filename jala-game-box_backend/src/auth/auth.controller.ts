import { Body, Controller } from '@nestjs/common';
import { AuthService } from './auth.service';
import { CreateUserDto } from 'src/user/dto/CreateUserDto';
import { Post } from '@nestjs/common';
@Controller('/auth')
export class AuthController {
  constructor(private readonly authService: AuthService) {}
  @Post()
  async signIn(@Body() body: CreateUserDto) {
    // eslint-disable-next-line @typescript-eslint/no-unsafe-return
    return await this.authService.signIn(body);
  }
}
