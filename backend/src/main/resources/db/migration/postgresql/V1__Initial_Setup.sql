-- Create users table
CREATE TABLE IF NOT EXISTS users (
    id BIGSERIAL PRIMARY KEY,
    username VARCHAR(255) NOT NULL UNIQUE,
    password VARCHAR(255),
    email VARCHAR(255)
);

-- Create app_user_roles table (AppUser uses @ElementCollection for roles)
CREATE TABLE IF NOT EXISTS app_user_roles (
    app_user_id BIGINT NOT NULL,
    roles VARCHAR(255),
    CONSTRAINT FKcbkg2c0sxfvw6vfl0fk17eo7c FOREIGN KEY (app_user_id) REFERENCES users(id)
);

-- Create complaints table
CREATE TABLE IF NOT EXISTS complaints (
    id BIGSERIAL PRIMARY KEY,
    created_date TIMESTAMP(6),
    customer_name VARCHAR(255),
    description VARCHAR(255),
    email VARCHAR(255),
    issue_type VARCHAR(255),
    phone VARCHAR(255),
    priority VARCHAR(255),
    status VARCHAR(255),
    updated_date TIMESTAMP(6)
);
