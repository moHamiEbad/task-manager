import type { User } from "../../domain/entities/User";
import type { TokenService } from "../../application/ports/TokenService";

import { getEnv } from "../../infrastructure/config/env";

import { sign, type SignOptions } from "jsonwebtoken";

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
}