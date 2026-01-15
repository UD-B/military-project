import { Body, Controller, Post, HttpCode, HttpStatus, Request, Get, UseGuards } from '@nestjs/common';
import { AuthService } from './auth.service';
import { AuthGuard } from './auth.guard';
import bcrypt from 'bcrypt'


@Controller('auth')
export class AuthController {
    constructor(private authService: AuthService) { }

    @Post('register')
    async register(
        @Body('name') name: string,
        @Body('password') password: string,
        @Body('email') email: string,
        @Body('role') role: string
    ) {
        const hashPassword = await bcrypt.hash(password, 12)

        return this.authService.create({
            name,
            password: hashPassword,
            email,
            role
        })
        }

    @HttpCode(HttpStatus.OK)
    @Post('login')
    signIn(@Body() signInDto: Record<string, any>) {
        return this.authService.login(signInDto.name, signInDto.password);
    }
}