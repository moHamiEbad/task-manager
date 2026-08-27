export class InvalidRegisterInputError extends Error {
    public constructor(message: string) {
        super(message);
        this.name = "InvalidRegisterInputError";
    }
}