import {
    Body,
    Controller,
    HttpCode,
    HttpException,
    HttpStatus,
    Post,
    UseGuards,
} from '@nestjs/common';
import {
    getCurrentUserId,
    PUBLIC as Public,
} from 'src/modules/common/decorators';
import { getCurrentUser } from 'src/modules/common/decorators/get-current-user.decorator';
import { RtGuard } from 'src/modules/common/guards';
import { AuthDto } from '../model';
import { AuthService } from '../service';
import { Tokens } from '../types';

@Controller('auth')
export class AuthController {
    public constructor(private readonly authService: AuthService) {}

    @Public()
    @Post('/signup')
    @HttpCode(HttpStatus.CREATED)
    public async signupLocal(@Body() dto: AuthDto): Promise<Tokens> {
        try {
            const tokens = await this.authService.signupLocal(dto);

            return tokens;
        } catch (error) {
            throw new HttpException('Signup failed', HttpStatus.BAD_REQUEST);
        }
    }

    @Public()
    @Post('/signin')
    @HttpCode(HttpStatus.OK)
    public async signinLocal(@Body() dto: AuthDto): Promise<Tokens> {
        try {
            const tokens = this.authService.signinLocal(dto);

            return tokens;
        } catch (error) {
            throw new HttpException('Signup failed', HttpStatus.BAD_REQUEST);
        }
    }

    @Post('/logout')
    @HttpCode(HttpStatus.OK)
    public async logout(@getCurrentUserId() userId: string): Promise<boolean> {
        try {
            return await this.authService.logout(userId);
        } catch (error) {
            throw new HttpException('Logout failed', HttpStatus.BAD_REQUEST);
        }
    }

    @UseGuards(RtGuard)
    @Post('/refresh')
    public async refreshTokens(
        @getCurrentUserId() userId: string,
        @getCurrentUser('refreshToken') refreshToken: string
    ): Promise<Tokens> {
        return this.authService.refreshTokens(userId, refreshToken);
    }
}
