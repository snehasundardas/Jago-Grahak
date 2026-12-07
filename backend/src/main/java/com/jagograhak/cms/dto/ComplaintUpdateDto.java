package com.jagograhak.cms.dto;

import com.jagograhak.cms.entity.ComplaintStatus;
import com.jagograhak.cms.entity.ComplaintPriority;

public class ComplaintUpdateDto {
    private ComplaintStatus status;
    private ComplaintPriority priority;
    private String resolutionNotes;
    private String customerReview;

    public ComplaintStatus getStatus() {
        return status;
    }

    public void setStatus(ComplaintStatus status) {
        this.status = status;
    }

    public ComplaintPriority getPriority() {
        return priority;
    }

    public void setPriority(ComplaintPriority priority) {
        this.priority = priority;
    }

    public String getResolutionNotes() {
        return resolutionNotes;
    }

    public void setResolutionNotes(String resolutionNotes) {
        this.resolutionNotes = resolutionNotes;
    }

    public String getCustomerReview() {
        return customerReview;
    }

    public void setCustomerReview(String customerReview) {
        this.customerReview = customerReview;
    }
}
