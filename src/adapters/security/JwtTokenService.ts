import type { User } from "../../domain/entities/User";
import type { UserId } from "../../domain/types/identifiers";
import type { AccessTokenPayload, TokenService } from "../../application/ports/TokenService";
import { InvalidAccessTokenError } from "../../application/errors/InvalidAccessTokenError"
import { getEnv } from "../../infrastructure/config/env";

import {
    sign,
    verify,
    type JwtPayload,
    type SignOptions,
} from "jsonwebtoken";

export class JwtTokenService implements TokenService {
    public createAccessToken(user: User): string {
        if (user.id === null) {
            throw new Error(
                "Cannot create an access token for an unpersisted user",
            );
        }

        const jwtSecret = getEnv("JWT_SECRET");

        // IMPORTANT SYNTAX: `NonNullable<SignOptions["expiresIn"]>` Take the type of SignOptions.expiresIn, but remove null and undefined.
        const jwtExpiresIn = getEnv("JWT_EXPIRES_IN") as NonNullable<SignOptions["expiresIn"]>;

        return sign(
            {
                sub: String(user.id),
                username: user.username,
            },
            jwtSecret,
            {
                expiresIn: jwtExpiresIn,
            },
        );
    }

    public verifyAccessToken(
        token: string,
    ): AccessTokenPayload {
        try {
            const decoded = verify(token, getEnv("JWT_SECRET"));

            if (typeof decoded === "string") 
                throw new InvalidAccessTokenError();

            return JwtTokenService.toAccessTokenPayload(decoded);
        } catch {
            throw new InvalidAccessTokenError();
        }
    }

    private static toAccessTokenPayload(
        payload: JwtPayload,
    ): AccessTokenPayload {
        if (typeof payload.sub !== "string" || typeof payload.username !== "string") 
            throw new InvalidAccessTokenError();
        
        const userId = Number(payload.sub);

        if (!Number.isInteger(userId) || userId <= 0) 
            throw new InvalidAccessTokenError();

        return {
            userId,
            username: payload.username,
        };
    }
}