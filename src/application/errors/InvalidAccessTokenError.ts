export class InvalidAccessTokenError extends Error {
    public constructor(
        message = "Invalid or expired access token",
    ) {
        super(message);
        this.name = "InvalidAccessTokenError";
    }
}