import { MySqlUserRepository } from "../../adapters/mysql/MySqlUserRepository";
import { BcryptPasswordHasher } from "../../adapters/security/BcryptPasswordHasher";
import { JwtTokenService } from "../../adapters/security/JwtTokenService";
import { AuthController } from "../../adapters/http/controllers/AuthController";
import { LoginUser } from "../../application/use-cases/auth/LoginUser";
import { RegisterUser } from "../../application/use-cases/auth/RegisterUser";
import { createRequirAuth } from "../../adapters/http/middleware/requireAuth";


const userRepository = new MySqlUserRepository();
const passwordHasher = new BcryptPasswordHasher();
const tokenService = new JwtTokenService();

const loginUser = new LoginUser(
    userRepository,
    passwordHasher,
    tokenService,
);

const registerUser = new RegisterUser(
    userRepository,
    passwordHasher,
    tokenService,
);

export const authController = new AuthController(
    loginUser,
    registerUser,
);

export const requireAuth = createRequirAuth(tokenService);

