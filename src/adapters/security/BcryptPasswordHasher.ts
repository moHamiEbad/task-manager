import type { PasswordHasher } from "../../application/ports/PasswordHasher";

import bcrypt from "bcryptjs";

const SALT_ROUNDS = 10;

export class BcryptPasswordHasher implements PasswordHasher {
    
    public async hash(password: string): Promise<string> {
        return bcrypt.hash(password, SALT_ROUNDS);
    } 

    public async compare(password: string, passwordHash: string): Promise<boolean> {
        return bcrypt.compare(password, passwordHash);
    }
}