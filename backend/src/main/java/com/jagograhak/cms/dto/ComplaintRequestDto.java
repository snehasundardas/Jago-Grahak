package com.jagograhak.cms.dto;

import com.jagograhak.cms.entity.ComplaintCategory;
import com.jagograhak.cms.entity.ComplaintPriority;
import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Size;

public class ComplaintRequestDto {
    @NotBlank
    private String customerName;
    @Email
    private String email;
    @NotBlank
    private String phone;
    @NotNull
    private ComplaintCategory category;
    @NotBlank
    @Size(min = 5, max = 1000)
    private String description;
    private ComplaintPriority priority;

    public String getCustomerName() {
        return customerName;
    }

    public void setCustomerName(String customerName) {
        this.customerName = customerName;
    }

    public String getEmail() {
        return email;
    }

    public void setEmail(String email) {
        this.email = email;
    }

    public String getPhone() {
        return phone;
    }

    public void setPhone(String phone) {
        this.phone = phone;
    }

    public ComplaintCategory getCategory() {
        return category;
    }

    public void setCategory(ComplaintCategory category) {
        this.category = category;
    }

    public String getDescription() {
        return description;
    }

    public void setDescription(String description) {
        this.description = description;
    }

    public ComplaintPriority getPriority() {
        return priority;
    }

    public void setPriority(ComplaintPriority priority) {
        this.priority = priority;
    }
}
