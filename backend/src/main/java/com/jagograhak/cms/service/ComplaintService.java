package com.jagograhak.cms.service;

import com.jagograhak.cms.dto.ComplaintAssignmentDto;
import com.jagograhak.cms.dto.ComplaintRequestDto;
import com.jagograhak.cms.dto.ComplaintResponseDto;
import com.jagograhak.cms.dto.ComplaintSearchCriteria;
import com.jagograhak.cms.dto.ComplaintUpdateDto;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;

public interface ComplaintService {
    ComplaintResponseDto registerComplaint(ComplaintRequestDto request, String username);
    ComplaintResponseDto assignComplaint(Long id, ComplaintAssignmentDto assignment);
    ComplaintResponseDto updateComplaint(Long id, ComplaintUpdateDto updateDto);
    ComplaintResponseDto getById(Long id);
    Page<ComplaintResponseDto> list(Pageable pageable);
    Page<ComplaintResponseDto> getCustomerComplaints(String username, Pageable pageable);
    Page<ComplaintResponseDto> getEmployeeComplaints(String username, Pageable pageable);
    Page<ComplaintResponseDto> search(ComplaintSearchCriteria criteria, Pageable pageable);
}
