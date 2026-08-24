export class HttpError extends Error {
    public readonly isExpected = true;

    public constructor(
        message: string,
        public readonly statusCode: number,
    ) {
        super(message);
        this.name = "HttpError";
    }
}