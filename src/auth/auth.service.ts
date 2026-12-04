import { randomUUID } from 'node:crypto';
import { ConflictException, Injectable, UnauthorizedException } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { JwtService } from '@nestjs/jwt';
import * as argon2 from 'argon2';
import { UsersService } from '../users/users.service';
import { User } from '../users/user.interface';
import { RegisterDto } from './dto/register.dto';
import { LoginDto } from './dto/login.dto';

@Injectable()
export class AuthService {
  constructor(
    private readonly users: UsersService,
    private readonly jwt: JwtService,
    private readonly config: ConfigService,
  ) {}

  private toPublicUser(user: User) {
    return { id: user.id, email: user.email, roles: user.roles, restaurantId: user.restaurantId };
  }

  async register(dto: RegisterDto) {
    if (await this.users.findByEmail(dto.email)) {
      throw new ConflictException('Email already registered');
    }
    const passwordHash = await argon2.hash(dto.password, { type: argon2.argon2id });
    const user = await this.users.create(dto.email, passwordHash, ['customer']);
    return this.toPublicUser(user);
  }

  async login(dto: LoginDto) {
    const user = await this.users.findByEmail(dto.email);
    const ok = user ? await argon2.verify(user.passwordHash, dto.password) : false;
    if (!ok || !user) throw new UnauthorizedException('Invalid credentials');
    const tokens = await this.issueTokens(user);
    return { ...tokens, user: this.toPublicUser(user) };
  }

  private async issueTokens(user: User) {
    const accessPayload = { sub: user.id, email: user.email, roles: user.roles, restaurantId: user.restaurantId };
    const refreshPayload = { sub: user.id };
    const accessSecret = this.config.getOrThrow<string>('JWT_ACCESS_SECRET');
    const refreshSecret = this.config.getOrThrow<string>('JWT_REFRESH_SECRET');

    const [accessToken, refreshToken] = await Promise.all([
      this.jwt.signAsync(accessPayload, { secret: accessSecret, algorithm: 'HS256', expiresIn: '15m', issuer: 'addis-eats' }),
      this.jwt.signAsync(refreshPayload, { secret: refreshSecret, algorithm: 'HS256', expiresIn: '7d', issuer: 'addis-eats', jwtid: randomUUID() }),
    ]);

    const refreshHash = await argon2.hash(refreshToken, { type: argon2.argon2id });
    await this.users.setRefreshHash(user.id, refreshHash);
    return { accessToken, refreshToken };
  }

  async refresh(presentedToken: string) {
    let payload: { sub: number };
    try {
      payload = await this.jwt.verifyAsync(presentedToken, {
        secret: this.config.getOrThrow<string>('JWT_REFRESH_SECRET'),
        algorithms: ['HS256'],
        issuer: 'addis-eats',
      });
    } catch {
      throw new UnauthorizedException('Invalid refresh token');
    }

    const user = this.users.findById(Number(payload.sub));
    if (!user?.refreshHash) throw new UnauthorizedException('Invalid refresh token');
    const matches = await argon2.verify(user.refreshHash, presentedToken);
    if (!matches) throw new UnauthorizedException('Invalid refresh token');

    return this.issueTokens(user);
  }

  async logout(userId: number) {
    await this.users.clearRefreshHash(userId);
    return { message: 'Logged out. The access token can remain valid for up to 15 minutes.' };
  }
}
