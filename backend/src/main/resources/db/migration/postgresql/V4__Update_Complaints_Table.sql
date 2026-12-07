-- Add customer_id column (foreign key to users)
ALTER TABLE complaints
ADD COLUMN customer_id BIGINT;
ALTER TABLE complaints
ADD CONSTRAINT fk_complaints_customer FOREIGN KEY (customer_id) REFERENCES users(id);

-- Rename issue_type to category
ALTER TABLE complaints
RENAME COLUMN issue_type TO category;

-- Add assigned_employee_id column (foreign key to users)
ALTER TABLE complaints
ADD COLUMN assigned_employee_id BIGINT;
ALTER TABLE complaints
ADD CONSTRAINT fk_complaints_employee FOREIGN KEY (assigned_employee_id) REFERENCES users(id);

-- Add resolution_notes and customer_review (TEXT columns)
ALTER TABLE complaints
ADD COLUMN resolution_notes TEXT;
ALTER TABLE complaints
ADD COLUMN customer_review TEXT;
