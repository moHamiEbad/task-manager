export function getEnv(name: string): string {
    const value = process.env[name];

    if (value === undefined) {
        throw new Error(
            `Missing required environment variable: ${name}`,
        );
    }

    return value;
}

export function getNumberEnv(name: string): number {
    const rawValue = getEnv(name);
    const value = Number(rawValue);

    if (!Number.isFinite(value)) {
        throw new Error(
            `Environment variable ${name} must be a number`,
        );
    }

    return value;
}

export function getAccessTokenCookieMaxAgeMs(): number {
    return getNumberEnv("ACCESS_TOKEN_COOKIE_MAX_AGE_DAYS") * 24 * 60 * 60 * 1000;
}