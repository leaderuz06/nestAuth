

import type { ConfigType } from '@nestjs/config';
import { PassportStrategy } from "@nestjs/passport";
import { ExtractJwt, Strategy } from "passport-jwt";
import { AuthJwtPayload } from "../types/auth-jwtPayload";
import { Inject, Injectable } from "@nestjs/common";
import refreshJwtConfig from '../config/refresh.jwt.config';
import { Request } from 'express';
import { AuthService } from '../auth.service';

@Injectable()
export class RefreshJwtStrategy extends PassportStrategy(Strategy, 'refresh-strategy') {
    constructor(@Inject(refreshJwtConfig.KEY)
     private refreshjwtConfiguration: ConfigType<typeof refreshJwtConfig>,
    private authService: AuthService){
        super({
            jwtFromRequest: ExtractJwt.fromAuthHeaderAsBearerToken(),
            secretOrKey: refreshjwtConfiguration.secret as string,
            ignoreExpiration: false,
            passReqToCallback: true,
        })
    }

    async validate(req: Request, payload: AuthJwtPayload) {
        const refreshToken = req.get("authorization")?.replace("Bearer", "").trim();
        if (!refreshToken) {
            throw new Error('Refresh token is missing');
        }
        const userId = payload.sub;
        return this.authService.validateRefreshToken(userId, refreshToken);
    }
}