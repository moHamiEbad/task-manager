USE task_manager_db;

DROP TABLE tasks;

CREATE TABLE tasks (
    id           INT PRIMARY KEY AUTO_INCREMENT,

    title        VARCHAR(30) NOT NULL,
    description  VARCHAR(200),
    is_completed BOOLEAN     NOT NULL DEFAULT FALSE,

    created_at   TIMESTAMP   NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at   TIMESTAMP   NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,

    user_id      INT         NOT NULL,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
);
