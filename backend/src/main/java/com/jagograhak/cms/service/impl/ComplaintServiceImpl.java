package com.jagograhak.cms.service.impl;

import com.jagograhak.cms.dto.ComplaintRequestDto;
import com.jagograhak.cms.dto.ComplaintResponseDto;
import com.jagograhak.cms.dto.ComplaintSearchCriteria;
import com.jagograhak.cms.dto.ComplaintStatusUpdateDto;
import com.jagograhak.cms.entity.Complaint;
import com.jagograhak.cms.exception.NotFoundException;
import com.jagograhak.cms.repository.ComplaintRepository;
import com.jagograhak.cms.service.ComplaintService;
import jakarta.persistence.criteria.Predicate;
import java.util.ArrayList;
import java.util.List;
import org.modelmapper.ModelMapper;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.domain.Specification;
import org.springframework.stereotype.Service;

@Service
public class ComplaintServiceImpl implements ComplaintService {

    private final ComplaintRepository complaintRepository;
    private final ModelMapper modelMapper;

    public ComplaintServiceImpl(ComplaintRepository complaintRepository, ModelMapper modelMapper) {
        this.complaintRepository = complaintRepository;
        this.modelMapper = modelMapper;
    }

    @Override
    public ComplaintResponseDto registerComplaint(ComplaintRequestDto request) {
        Complaint complaint = modelMapper.map(request, Complaint.class);
        complaint.setStatus("OPEN");
        return modelMapper.map(complaintRepository.save(complaint), ComplaintResponseDto.class);
    }

    @Override
    public ComplaintResponseDto updateStatus(Long id, ComplaintStatusUpdateDto statusUpdate) {
        Complaint complaint = complaintRepository.findById(id)
                .orElseThrow(() -> new NotFoundException("Complaint not found"));
        complaint.setStatus(statusUpdate.getStatus());
        return modelMapper.map(complaintRepository.save(complaint), ComplaintResponseDto.class);
    }

    @Override
    public ComplaintResponseDto getById(Long id) {
        Complaint complaint = complaintRepository.findById(id)
                .orElseThrow(() -> new NotFoundException("Complaint not found"));
        return modelMapper.map(complaint, ComplaintResponseDto.class);
    }

    @Override
    public Page<ComplaintResponseDto> list(Pageable pageable) {
        return complaintRepository.findAll(pageable)
                .map(c -> modelMapper.map(c, ComplaintResponseDto.class));
    }

    @Override
    public Page<ComplaintResponseDto> search(ComplaintSearchCriteria criteria, Pageable pageable) {
        Specification<Complaint> specification = (root, query, cb) -> {
            List<Predicate> predicates = new ArrayList<>();
            if (criteria.getComplaintId() != null) {
                predicates.add(cb.equal(root.get("id"), criteria.getComplaintId()));
            }
            if (criteria.getCustomerName() != null) {
                predicates.add(cb.like(cb.lower(root.get("customerName")), "%" + criteria.getCustomerName().toLowerCase() + "%"));
            }
            if (criteria.getIssueType() != null) {
                predicates.add(cb.equal(root.get("issueType"), criteria.getIssueType()));
            }
            if (criteria.getPriority() != null) {
                predicates.add(cb.equal(root.get("priority"), criteria.getPriority()));
            }
            if (criteria.getStatus() != null) {
                predicates.add(cb.equal(root.get("status"), criteria.getStatus()));
            }
            return cb.and(predicates.toArray(new Predicate[0]));
        };
        return complaintRepository.findAll(specification, pageable)
                .map(c -> modelMapper.map(c, ComplaintResponseDto.class));
    }
}

