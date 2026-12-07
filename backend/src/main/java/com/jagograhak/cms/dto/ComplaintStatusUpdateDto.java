package com.jagograhak.cms.dto;

import jakarta.validation.constraints.NotBlank;

public class ComplaintStatusUpdateDto {
    @NotBlank
    private String status;

    public String getStatus() {
        return status;
    }

    public void setStatus(String status) {
        this.status = status;
    }
}


