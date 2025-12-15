import { Body, Controller, Post, HttpCode, HttpStatus } from '@nestjs/common';
import { AuthService } from './auth.service';
import { CreateUserDto } from 'src/user/dto/CreateUserDto';
import { SignInDto } from './dto/SignInDto';

@Controller('auth')
export class AuthController {
  constructor(private readonly authService: AuthService) {}


  @HttpCode(HttpStatus.OK)
  @Post('login')
  async signIn(@Body() signInDto: SignInDto) {
    //
    //
    // usamos o DTO de Login
    return await this.authService.signIn(signInDto);
  }


  @Post('register')
  async signUp(@Body() createUserDto: CreateUserDto) {

    return await this.authService.signUp(createUserDto);
  }
}
