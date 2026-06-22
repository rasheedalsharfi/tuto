import { Injectable } from '@nestjs/common';
export type User = {
  userId: number;
  username: string;
  password: string;
};
const users: User[] = [
  { userId: 1, username: 'john_doe', password: 'secure_password' },
  { userId: 2, username: 'jane_smith', password: 'another_secure_password' },
];
@Injectable()
export class UsersService {
  async findByUsername(username: string): Promise<User | undefined> {
    return users.find((user) => user.username === username);
  }
}
