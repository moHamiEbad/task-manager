import type { UserId } from "../../../domain/types/identifiers";

declare global {
    namespace Express {
        interface Request {
            user?: {
                id: UserId;
                username: string;
            };
        }
    }
}

export {};