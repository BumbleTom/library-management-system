import { Injectable } from '@nestjs/common';
import * as bcrypt from 'bcrypt';

@Injectable()
export class AuthService {
  private users: any[] = [];

  async register(registerDto: any) {
    const hashedPassword = await bcrypt.hash(
      registerDto.password,
      10,
    );

    const user = {
      id: this.users.length + 1,
      name: registerDto.name,
      email: registerDto.email,
      password: hashedPassword,
      role: 'PATRON',
    };

    this.users.push(user);

    return {
      message: 'User registered successfully',
      user: {
        id: user.id,
        email: user.email,
      },
    };
  }

  async login(loginDto: any) {
    const user = this.users.find(
      (u) => u.email === loginDto.email,
    );

    if (!user) {
      return {
        message: 'Invalid credentials',
      };
    }

    const match = await bcrypt.compare(
      loginDto.password,
      user.password,
    );

    if (!match) {
      return {
        message: 'Invalid credentials',
      };
    }

    return {
      access_token: 'sample-jwt-token',
      user: {
        id: user.id,
        email: user.email,
        role: user.role,
      },
    };
  }
}