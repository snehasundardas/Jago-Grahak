package com.jagograhak.cms.service;

import com.jagograhak.cms.dto.ComplaintRequestDto;
import com.jagograhak.cms.dto.ComplaintResponseDto;
import com.jagograhak.cms.dto.ComplaintSearchCriteria;
import com.jagograhak.cms.dto.ComplaintStatusUpdateDto;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;

public interface ComplaintService {
    ComplaintResponseDto registerComplaint(ComplaintRequestDto request);

    ComplaintResponseDto updateStatus(Long id, ComplaintStatusUpdateDto statusUpdate);

    ComplaintResponseDto getById(Long id);

    Page<ComplaintResponseDto> list(Pageable pageable);

    Page<ComplaintResponseDto> search(ComplaintSearchCriteria criteria, Pageable pageable);
}

