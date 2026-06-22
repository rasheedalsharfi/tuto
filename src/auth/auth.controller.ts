import {
  Body,
  Controller,
  Get,
  HttpCode,
  HttpStatus,
  Post,
  UseGuards,
} from '@nestjs/common';
import { AuthService } from './auth.service';
import { AuthGuard } from './auth.guard';
import { CurrentUser } from './decorators/current-user.decorator';

@Controller('auth')
export class AuthController {
  constructor(private authService: AuthService) {}

  @HttpCode(HttpStatus.OK)
  @Post('/login')
  async login(
    @Body('username') username: string,
    @Body('password') password: string,
  ) {
    return this.authService.authenticate({ username, password });
  }

  @HttpCode(HttpStatus.CREATED)
  @Post('/register')
  async register(
    @Body('username') username: string,
    @Body('password') password: string,
  ) {
    return this.authService.register({ username, password });
  }

  @UseGuards(AuthGuard)
  @Get('/me')
  getProfile(@CurrentUser() user: any) {
    return user;
  }
}
