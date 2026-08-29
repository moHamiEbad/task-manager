export class InvalidLoginInputError extends Error {
    public constructor(message: string) {
        super(message);
        this.name = "InvalidLoginInputError";
    }
}