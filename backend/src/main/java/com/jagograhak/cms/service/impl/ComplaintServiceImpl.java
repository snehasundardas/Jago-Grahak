package com.jagograhak.cms.service.impl;

import com.jagograhak.cms.dto.ComplaintAssignmentDto;
import com.jagograhak.cms.dto.ComplaintRequestDto;
import com.jagograhak.cms.dto.ComplaintResponseDto;
import com.jagograhak.cms.dto.ComplaintSearchCriteria;
import com.jagograhak.cms.dto.ComplaintUpdateDto;
import com.jagograhak.cms.entity.AppUser;
import com.jagograhak.cms.entity.Complaint;
import com.jagograhak.cms.exception.NotFoundException;
import com.jagograhak.cms.repository.ComplaintRepository;
import com.jagograhak.cms.repository.UserRepository;
import com.jagograhak.cms.service.ComplaintService;
import jakarta.persistence.criteria.Predicate;
import org.modelmapper.ModelMapper;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.domain.Specification;
import org.springframework.stereotype.Service;

import java.util.ArrayList;
import java.util.List;

@Service
public class ComplaintServiceImpl implements ComplaintService {

    private final ComplaintRepository complaintRepository;
    private final UserRepository userRepository;
    private final ModelMapper modelMapper;

    public ComplaintServiceImpl(ComplaintRepository complaintRepository, UserRepository userRepository, ModelMapper modelMapper) {
        this.complaintRepository = complaintRepository;
        this.userRepository = userRepository;
        this.modelMapper = modelMapper;
    }

    @Override
    public ComplaintResponseDto registerComplaint(ComplaintRequestDto request, String username) {
        AppUser customer = userRepository.findByUsername(username)
                .orElseThrow(() -> new NotFoundException("Customer not found"));
        Complaint complaint = modelMapper.map(request, Complaint.class);
        complaint.setCustomer(customer);
        return toDto(complaintRepository.save(complaint));
    }

    @Override
    public ComplaintResponseDto assignComplaint(Long id, ComplaintAssignmentDto assignment) {
        Complaint complaint = complaintRepository.findById(id)
                .orElseThrow(() -> new NotFoundException("Complaint not found"));
        AppUser employee = userRepository.findById(assignment.getEmployeeId())
                .orElseThrow(() -> new NotFoundException("Employee not found"));
        complaint.setAssignedEmployee(employee);
        return toDto(complaintRepository.save(complaint));
    }

    @Override
    public ComplaintResponseDto updateComplaint(Long id, ComplaintUpdateDto updateDto) {
        Complaint complaint = complaintRepository.findById(id)
                .orElseThrow(() -> new NotFoundException("Complaint not found"));
        if (updateDto.getStatus() != null) {
            complaint.setStatus(updateDto.getStatus());
        }
        if (updateDto.getPriority() != null) {
            complaint.setPriority(updateDto.getPriority());
        }
        if (updateDto.getResolutionNotes() != null) {
            complaint.setResolutionNotes(updateDto.getResolutionNotes());
        }
        if (updateDto.getCustomerReview() != null) {
            complaint.setCustomerReview(updateDto.getCustomerReview());
        }
        return toDto(complaintRepository.save(complaint));
    }

    @Override
    public ComplaintResponseDto getById(Long id) {
        Complaint complaint = complaintRepository.findById(id)
                .orElseThrow(() -> new NotFoundException("Complaint not found"));
        return toDto(complaint);
    }

    @Override
    public Page<ComplaintResponseDto> list(Pageable pageable) {
        return complaintRepository.findAll(pageable).map(this::toDto);
    }

    @Override
    public Page<ComplaintResponseDto> getCustomerComplaints(String username, Pageable pageable) {
        AppUser customer = userRepository.findByUsername(username)
                .orElseThrow(() -> new NotFoundException("Customer not found"));
        return complaintRepository.findByCustomer(customer, pageable).map(this::toDto);
    }

    @Override
    public Page<ComplaintResponseDto> getEmployeeComplaints(String username, Pageable pageable) {
        AppUser employee = userRepository.findByUsername(username)
                .orElseThrow(() -> new NotFoundException("Employee not found"));
        return complaintRepository.findByAssignedEmployee(employee, pageable).map(this::toDto);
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
                predicates.add(cb.like(cb.lower(root.get("description")), "%" + criteria.getIssueType().toLowerCase() + "%"));
            }
            if (criteria.getPriority() != null) {
                predicates.add(cb.equal(root.get("priority"), criteria.getPriority()));
            }
            if (criteria.getStatus() != null) {
                predicates.add(cb.equal(root.get("status"), criteria.getStatus()));
            }
            return cb.and(predicates.toArray(new Predicate[0]));
        };
        return complaintRepository.findAll(specification, pageable).map(this::toDto);
    }

    private ComplaintResponseDto toDto(Complaint complaint) {
        ComplaintResponseDto dto = modelMapper.map(complaint, ComplaintResponseDto.class);
        dto.setCustomerId(complaint.getCustomer().getId());
        if (complaint.getAssignedEmployee() != null) {
            dto.setAssignedEmployeeId(complaint.getAssignedEmployee().getId());
            dto.setAssignedEmployeeName(complaint.getAssignedEmployee().getUsername());
        }
        return dto;
    }
}
