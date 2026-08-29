import type { Request, Response, NextFunction, RequestHandler } from "express";
import { HttpError } from "../errors/HttpError"
import { TokenService } from "../../../application/ports/TokenService"
import { InvalidAccessTokenError } from "../../../application/errors/InvalidAccessTokenError"

export function createRequirAuth(tokenService: TokenService): RequestHandler {
    return (req, res, next): void => {
        try {
            const token = req.cookies?.accessToken;

            if (!token) {
                next(new HttpError("You must log in first", 401));
                return;
            }

            const payload = tokenService.verifyAccessToken(token);

            req.user = {
                id: payload.userId,
                username: payload.username,
            };

            next();

        } catch (error: unknown) {
            if (error instanceof InvalidAccessTokenError) {
                next(new HttpError("Invalid or expired login session", 401));
                return;
            }
            next(error);
        }
    }
}