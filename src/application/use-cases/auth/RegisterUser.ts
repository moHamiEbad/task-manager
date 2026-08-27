import { User } from "../../../domain/entities/User";
import type {UserRepository} from "../../ports/UserRepository";
import type {PasswordHasher} from "../../ports/PasswordHasher";
import type {TokenService} from "../../ports/TokenService";
import {UserAlreadyExistsError} from "../../errors/UserAlreadyExistsError"
import {InvalidRegisterInputError} from "../../errors/InvalidRegisterInputError"




export type RegisterUserInput = {
    username: string;
    email: string;
    password: string;
}

export type RegisterUserOutput = {
    user: User;
    token: string;
};


export class RegisterUser {
    public constructor(
        private readonly userRepository: UserRepository,
        private readonly passwordHasher: PasswordHasher,
        private readonly tokenService: TokenService, 
    ) {}

    public async execute(input: RegisterUserInput): Promise<RegisterUserOutput> {

        if (!input.username || !input.email || !input.password) {
            throw new InvalidRegisterInputError("Username, email, and password are required",);
        }          
        
        let existingUser = await this.userRepository.findByUsername(input.username);

        if (existingUser !== null) 
            throw new UserAlreadyExistsError("Username already exists.");

        existingUser = await this.userRepository.findByEmail(input.email);

        if (existingUser !== null) 
            throw new UserAlreadyExistsError("Email already exists.");

        const passwordHash = await this.passwordHasher.hash(input.password);
        
        let user = User.create({
            username: input.username,
            email: input.email,
            passwordHash: passwordHash,
        });
        
        user = await this.userRepository.save(user);
        
        const token = this.tokenService.createAccessToken(user);

        return {user, token};
    }

}