import { Throttle } from '@nestjs/throttler';
import { Body, Controller, Get, HttpCode, HttpStatus, Post, Req } from '@nestjs/common';
import { ApiBearerAuth, ApiOperation, ApiResponse, ApiTags } from '@nestjs/swagger';
import { Request } from 'express';
import { AuthService } from './auth.service';
import { Public } from './public.decorator';
import { RegisterDto } from './dto/register.dto';
import { LoginDto } from './dto/login.dto';
import { RefreshDto } from './dto/refresh.dto';

interface AuthRequest extends Request { user: { id: number; email: string; roles: string[] }; }

@ApiTags('auth')
@Controller('auth')
export class AuthController {
  constructor(private readonly auth: AuthService) {}

  @Public()
  @Post('register') @Throttle({default:{limit:5,ttl:60000}})
  @ApiOperation({ summary: 'Register a customer account' })
  @ApiResponse({ status: 201, description: 'User created without returning the password hash.' })
  @ApiResponse({ status: 409, description: 'Email is already registered.' })
  register(@Body() dto: RegisterDto) { return this.auth.register(dto); }

  @Public()
  @Post('login') @Throttle({default:{limit:5,ttl:60000}})
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: 'Verify credentials and issue access and refresh tokens' })
  @ApiResponse({ status: 401, description: 'Invalid credentials.' })
  login(@Body() dto: LoginDto) { return this.auth.login(dto); }

  @Public()
  @Post('refresh') @Throttle({default:{limit:5,ttl:60000}})
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: 'Rotate the refresh token and issue a new token pair' })
  @ApiResponse({ status: 401, description: 'Invalid, expired or already-used refresh token.' })
  refresh(@Body() dto: RefreshDto) { return this.auth.refresh(dto.refreshToken); }

  @Get('me')
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Return the authenticated user from the verified access token' })
  me(@Req() req: AuthRequest) { return req.user; }

  @Post('logout')
  @HttpCode(HttpStatus.OK)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Clear the stored refresh-token hash for the current user' })
  logout(@Req() req: AuthRequest) { return this.auth.logout(req.user.id); }
}
