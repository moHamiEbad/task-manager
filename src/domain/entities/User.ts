import { InvalidUserError } from "../errors/InvalidUserError";
import type { UserId } from "../types/identifiers";

export type CreateUserProps = {
    username: string;
    email: string;
    passwordHash: string;
};

export type RestoreUserProps = {
    id: UserId;
    username: string;
    email: string;
    passwordHash: string;
    createdAt: Date;
    updatedAt: Date;
};

export class User {
    private constructor(
        public readonly id: UserId | null,
        private readonly _username: string,
        private readonly _email: string,
        private readonly _passwordHash: string,
        public readonly createdAt: Date | null,
        public readonly updatedAt: Date | null,
    ) {}

    public static create(props: CreateUserProps): User {
        User.validate(props);

        return new User(
            null,
            props.username,
            props.email,
            props.passwordHash,
            null,
            null,
        );
    }

    public static restore(props: RestoreUserProps): User {
        User.validate(props);

        return new User(
            props.id,
            props.username,
            props.email,
            props.passwordHash,
            props.createdAt,
            props.updatedAt,
        );
    }

    public get username(): string {
        return this._username;
    }

    public get email(): string {
        return this._email;
    }

    public get passwordHash(): string {
        return this._passwordHash;
    }

// TODO: Improve username, email, and password validation.
    private static validate(props: {
        username: string;
        email: string;
        passwordHash: string;
    }): void {
        if (props.username.length === 0) {
            throw new InvalidUserError("Username is required");
        }

        if (props.email.length === 0) {
            throw new InvalidUserError("Email is required");
        }

        if (props.passwordHash.length === 0) {
            throw new InvalidUserError("Password hash is required");
        }
    }
}