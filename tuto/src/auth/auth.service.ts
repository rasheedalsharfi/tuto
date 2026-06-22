import { Injectable, UnauthorizedException } from '@nestjs/common';
import { UsersService } from '../users/users.service';
type AuthInput = {
  username: string;
  password: string;
};
type SignInData = {
  userId: number;
  username: string;
};
type AuthResult = { accessToken: string; userId: number; username: string };
@Injectable()
export class AuthService {
  constructor(private usersService: UsersService) {}

  async authenticate(input: AuthInput): Promise<AuthResult> {
    const user = await this.validateUser(input);

    if (!user) {
      throw new UnauthorizedException();
    }
    return {
      accessToken: 'fake_access', // Replace with actual token generation logic
      userId: user.userId,
      username: user.username,
    };
  }
  async validateUser(input: AuthInput): Promise<SignInData | null> {
    const user = await this.usersService.findByUsername(input.username);

    if (user && user.password === input.password) {
      return { userId: user.userId, username: user.username };
    }
    // Implreementation for validating user credentials
    return null; // This is a placeholder implementation, replace it with your actual logic
    // This is a placeholder implementation, replace it with your actual logic}
  }
}
