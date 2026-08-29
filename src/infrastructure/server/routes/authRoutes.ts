import { Router } from "express";
import type { AuthController } from "../../../adapters/http/controllers/AuthController";

export function createAuthRoutes(userController: AuthController): Router {
    const router = Router();

    router.post("/login", userController.login);
    router.post("/signup", userController.signup);
    router.post("/logout", userController.logout);

    return router;
}