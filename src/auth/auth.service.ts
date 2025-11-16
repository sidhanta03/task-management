import { Injectable, UnauthorizedException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';

@Injectable()
export class AuthService {
  constructor(private jwtService: JwtService) {}

  async validateUser(username: string, password: string) {
    if (
      username === process.env.ADMIN_USERNAME &&
      password === process.env.ADMIN_PASSWORD
    ) {
      return { username };
    }

    throw new UnauthorizedException('Invalid credentials');
  }

  async login(username: string) {
    const payload = { username };
    const token = this.jwtService.sign(payload, {
  secret: process.env.JWT_SECRET,
});

    return {
      access_token: token,
    };
  }
}
