import type { User } from "../../domain/entities/User"
import type { UserId } from "../../domain/types/identifiers"

export type AccessTokenPayload = {
    userId: UserId;
    username: string;
};

export interface TokenService {

    createAccessToken(user: User): string;

    verifyAccessToken(token: string): AccessTokenPayload;
}