-- migrate:up
ALTER TABLE users
ADD COLUMN password_hash VARCHAR(255) NULL AFTER password;


-- migrate:down
ALTER TABLE users
DROP COLUMN password_hash;
