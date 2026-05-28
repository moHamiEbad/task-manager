-- migrate:up
ALTER TABLE tasks
DROP FOREIGN KEY tasks_ibfk_1;

ALTER TABLE tasks
ADD CONSTRAINT fk_tasks_user_id
FOREIGN KEY (user_id) REFERENCES users(id)
ON DELETE CASCADE;

-- migrate:down
ALTER TABLE tasks
DROP FOREIGN KEY fk_tasks_user_id;

ALTER TABLE tasks
ADD CONSTRAINT tasks_ibfk_1
FOREIGN KEY (user_id) REFERENCES users(id);
