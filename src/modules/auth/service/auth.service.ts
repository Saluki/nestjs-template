import { ForbiddenException, Injectable } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import * as argon from 'argon2';
import * as bcrypt from 'bcrypt';
import { PrismaService } from 'src/modules/prisma/service/index';
import { AuthDto } from '../model';
import { Tokens } from '../types';

@Injectable()
export class AuthService {
    public constructor(
        private readonly prisma: PrismaService,
        private readonly jwtService: JwtService
    ) {}

    public async signupLocal(dto: AuthDto): Promise<Tokens> {
        const hash = await this.hashData(dto.password);

        const newUser = this.prisma.user.create({
            data: {
                email: dto.email,
                hash,
            },
        });

        const tokens = await this.getTokens(
            (
                await newUser
            ).id,
            (
                await newUser
            ).email
        );

        await this.updateRtHash((await newUser).id, tokens.refreshToken);

        return tokens;
    }

    public async signinLocal(dto: AuthDto): Promise<Tokens> {
        const user = await this.prisma.user.findUnique({
            where: {
                email: dto.email,
            },
        });

        if (!user) throw new ForbiddenException('Access Denied');

        const passwordMatches = await argon.verify(user.hash, dto.password);
        if (!passwordMatches) {
            throw new ForbiddenException('Access Denied');
        }

        const tokens = await this.getTokens(user.id, user.email);
        await this.updateRtHash(user.id, tokens.refreshToken);

        return tokens;
    }

    public async logout(userId: string): Promise<boolean> {
        await this.prisma.user.updateMany({
            where: {
                id: userId,
                hashedRt: {
                    not: null,
                },
            },
            data: {
                hashedRt: null,
            },
        });
        return true;
    }

    public async refreshTokens(userId: string, rt: string): Promise<Tokens> {
        const user = await this.prisma.user.findUnique({
            where: {
                id: userId,
            },
        });
        if (!user || !user.hashedRt) {
            throw new ForbiddenException('Access Denied');
        }

        const rtMatches = await argon.verify(user.hashedRt, rt);
        if (!rtMatches) {
            throw new ForbiddenException('Access Denied');
        }

        const tokens = await this.getTokens(user.id, user.email);

        await this.updateRtHash(user.id, tokens.refreshToken);

        return tokens;
    }

    public async hashData(data: string): Promise<string> {
        return bcrypt.hash(data, 10);
    }

    public async getTokens(userId: string, email: string): Promise<Tokens> {
        const [at, rt] = (await Promise.all([
            this.jwtService.signAsync(
                {
                    sub: userId,
                    email,
                },
                {
                    secret: process.env.JWT_SECRET,
                    expiresIn: 60 * 15,
                }
            ),
            this.jwtService.signAsync(
                {
                    sub: userId,
                    email,
                },
                {
                    secret: process.env.RT_SECRET,
                    expiresIn: 60 * 60 * 24 * 7,
                }
            ),
        ])) as [string, string];
        return {
            accessToken: at,
            refreshToken: rt,
        };
    }

    public async updateRtHash(userId: string, rt: string) {
        const hash = await this.hashData(rt);

        await this.prisma.user.update({
            where: {
                id: userId,
            },
            data: {
                hashedRt: hash,
            },
        });
    }
}
