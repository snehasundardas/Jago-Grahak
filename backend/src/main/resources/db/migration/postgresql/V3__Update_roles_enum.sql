-- PostgreSQL stores roles as VARCHAR (the JPA @ElementCollection maps the Role
-- enum to strings), so no ENUM conversion is required. This migration exists only
-- to keep the version sequence aligned with the MySQL migration set.
ALTER TABLE app_user_roles ALTER COLUMN roles TYPE VARCHAR(255);
