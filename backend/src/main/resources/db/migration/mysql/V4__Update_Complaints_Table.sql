-- Add customer_id column (foreign key to users)
ALTER TABLE complaints
ADD COLUMN customer_id BIGINT,
ADD CONSTRAINT fk_complaints_customer FOREIGN KEY (customer_id) REFERENCES users(id);

-- Rename issue_type to category (since we're using enum)
ALTER TABLE complaints 
CHANGE COLUMN issue_type category VARCHAR(255);

-- Add assigned_employee_id column (foreign key to users)
ALTER TABLE complaints
ADD COLUMN assigned_employee_id BIGINT,
ADD CONSTRAINT fk_complaints_employee FOREIGN KEY (assigned_employee_id) REFERENCES users(id);

-- Add resolution_notes and customer_review (TEXT columns)
ALTER TABLE complaints
ADD COLUMN resolution_notes TEXT,
ADD COLUMN customer_review TEXT;

-- Update priority and status to use enum strings (if needed)
