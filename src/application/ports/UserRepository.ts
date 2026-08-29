import type {User} from "../../domain/entities/User"

export interface UserRepository {

    save(user: User): Promise<User>;

    findByUsername(username: string): Promise<User | null>
    
    findByEmail(email: string): Promise<User | null>
    
}