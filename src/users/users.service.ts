import { Injectable, ConflictException } from '@nestjs/common';
export type User = {
  userId: number;
  username: string;
  password: string;
};
let nextId = 3;
const users: User[] = [
  { userId: 1, username: 'john_doe', password: 'secure_password' },
  { userId: 2, username: 'jane_smith', password: 'another_secure_password' },
];
@Injectable()
export class UsersService {
  async findByUsername(username: string): Promise<User | undefined> {
    return users.find((user) => user.username === username);
  }

  async create(username: string, password: string): Promise<User> {
    const existing = await this.findByUsername(username);
    if (existing) {
      throw new ConflictException('Username already exists');
    }
    const user: User = { userId: nextId++, username, password };
    users.push(user);
    return user;
  }
}
