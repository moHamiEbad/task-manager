import type { NextFunction, Request, Response, } from "express";

import type { LoginUser } from "../../../application/use-cases/auth/LoginUser"
import type { RegisterUser } from "../../../application/use-cases/auth/RegisterUser"

import { HttpError } from "../errors/HttpError"
import { getEnv, getAccessTokenCookieMaxAgeMs } from "../../../infrastructure/config/env"

import { InvalidLoginInputError } from "../../../application/errors/InvalidLoginInputError"
import { InvalidCredentialsError } from "../../../application/errors/InvalidCredentialsError"
import { UserAlreadyExistsError } from "../../../application/errors/UserAlreadyExistsError"
import { InvalidRegisterInputError } from "../../../application/errors/InvalidRegisterInputError"


export class UserController {
    public constructor(
        private readonly loginUser: LoginUser,
        private readonly registerUser: RegisterUser,
    ) { }

    public login = async (
        req: Request,
        res: Response,
        next: NextFunction,
    ): Promise<void> => {
        try {
            const username = req.body.username;
            const password = req.body.password;

            const { user, token } = await this.loginUser.execute({ username, password });

            UserController.setAccessTokenCookie(res, token);

            res.status(200).json({
                status: "ok",
                message: "Logged in successfully",
                user: {
                    id: user.id,
                    username: user.username,
                },
            });

        } catch (error: unknown) {

            if (error instanceof InvalidLoginInputError) {
                next(new HttpError(error.message, 400));
                return;
            }

            if (error instanceof InvalidCredentialsError) {
                next(new HttpError(error.message, 401));
                return;
            }

            next(error);
        }
    }

    public signup = async (
        req: Request,
        res: Response,
        next: NextFunction,
    ) => {
        try {
            const username = req.body.username;
            const email = req.body.email;
            const password = req.body.password;

            const { user, token } = await this.registerUser.execute({ username, email, password });

            UserController.setAccessTokenCookie(res, token);

            res.status(201).json({
                status: "ok",
                message: "User signed up successfully",
                user: {
                    id: user.id,
                    username: user.username,
                    email: user.email,
                },
            });

        } catch (error: unknown) {

            if (error instanceof InvalidRegisterInputError) {
                next(new HttpError(error.message, 400));
                return;
            }

            if (error instanceof UserAlreadyExistsError) {
                next(new HttpError(error.message, 409));
                return;
            }

            next(error);
        }
    }

    // IMPORTANT: Why logout does not have use-case? Because it don't not require any application-level behavior to be performed. 
    public logout = async (
        req: Request,
        res: Response,
        next: NextFunction,
    ): Promise<void> => {
        try {
            res.clearCookie("accessToken", {
                httpOnly: true,
                secure: getEnv("NODE_ENV") === "production",
                sameSite: "lax",
            });

            res.status(200).json({
                status: "ok",
                message: "Logged out successfully",
            });
        } catch (error: unknown) {
            next(error);
        }
    };

    private static setAccessTokenCookie(
        res: Response,
        token: string,
    ): void {
        res.cookie("accessToken", token, {
            httpOnly: true,
            secure: getEnv("NODE_ENV") === "production",
            sameSite: "lax",
            maxAge: getAccessTokenCookieMaxAgeMs(),
        });
    }
}