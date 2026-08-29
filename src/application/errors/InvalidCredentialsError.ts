export class InvalidCredentialsError extends Error {
    public constructor(message = "Invalid username or password") {
        super(message);
        this.name = "InvalidCredentialsError";
    }
}