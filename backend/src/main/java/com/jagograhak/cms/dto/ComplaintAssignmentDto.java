package com.jagograhak.cms.dto;

import jakarta.validation.constraints.NotNull;

public class ComplaintAssignmentDto {
    @NotNull
    private Long employeeId;

    public Long getEmployeeId() {
        return employeeId;
    }

    public void setEmployeeId(Long employeeId) {
        this.employeeId = employeeId;
    }
}
