-- migrate:up
ALTER TABLE users
    MODIFY COLUMN password_hash VARCHAR(255) NOT NULL;

-- migrate:down
ALTER TABLE users
    MODIFY COLUMN password_hash VARCHAR(255) NULL;
