-- First, remove the foreign key constraint to modify the table
ALTER TABLE app_user_roles DROP FOREIGN KEY FKcbkg2c0sxfvw6vfl0fk17eo7c;

-- Now modify the roles column to use the new ENUM values
ALTER TABLE app_user_roles 
MODIFY COLUMN roles ENUM('ADMIN', 'EMPLOYEE', 'CUSTOMER');

-- Re-add the foreign key constraint
ALTER TABLE app_user_roles 
ADD CONSTRAINT FKcbkg2c0sxfvw6vfl0fk17eo7c 
FOREIGN KEY (app_user_id) REFERENCES users(id);
