import type {UserRepository} from "../../ports/UserRepository";
import type {PasswordHasher} from "../../ports/PasswordHasher";
import type {TokenService} from "../../ports/TokenService";
import {InvalidCredentialsError} from "../../errors/InvalidCredentialsError"
import {InvalidLoginInputError} from "../../errors/InvalidLoginInputError"
import type {User} from "../../../domain/entities/User"

export type LoginUserInput = {
    username: string;
    password: string;
}

export type LoginUserOutput = {
    user: User;
    token: string;
}


export class LoginUser {
    public constructor(
        private readonly userRepository: UserRepository,
        private readonly passwordHasher: PasswordHasher,
        private readonly tokenService: TokenService
    ) {}

    public async execute(input: LoginUserInput): Promise<LoginUserOutput> {

        if (!input.username || !input.password) {
            throw new InvalidLoginInputError("Username and password are required",);
        }

        const user = await this.userRepository.findByUsername(input.username);

        if (user === null) {
            throw new InvalidCredentialsError();
        }

        const passwordMatch = await this.passwordHasher.compare(input.password, user.passwordHash);

        if (!passwordMatch) {
            throw new InvalidCredentialsError();
        }

        const token = this.tokenService.createAccessToken(user);

        return {user, token}
    }
}