-- migrate:up
ALTER TABLE users
    DROP COLUMN password;

-- migrate:down
ALTER TABLE users
    ADD COLUMN password VARCHAR(30) NULL AFTER email;
