import type {User} from "../../domain/entities/User"

export interface TokenService {

    createAccessToken(user: User): string;

}