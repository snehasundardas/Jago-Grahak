package com.jagograhak.cms.controller;

import com.jagograhak.cms.dto.ComplaintAssignmentDto;
import com.jagograhak.cms.dto.ComplaintRequestDto;
import com.jagograhak.cms.dto.ComplaintResponseDto;
import com.jagograhak.cms.dto.ComplaintSearchCriteria;
import com.jagograhak.cms.dto.ComplaintUpdateDto;
import com.jagograhak.cms.service.ComplaintService;
import jakarta.validation.Valid;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Pageable;
import org.springframework.data.domain.Sort;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/complaints")
public class ComplaintController {

    private final ComplaintService complaintService;

    public ComplaintController(ComplaintService complaintService) {
        this.complaintService = complaintService;
    }

    @PostMapping("/register")
    @PreAuthorize("hasAnyAuthority('CUSTOMER', 'ADMIN')")
    public ResponseEntity<ComplaintResponseDto> register(@Valid @RequestBody ComplaintRequestDto requestDto,
                                                         Authentication authentication) {
        String username = authentication.getName();
        return ResponseEntity.ok(complaintService.registerComplaint(requestDto, username));
    }

    @PostMapping("/{id}/assign")
    @PreAuthorize("hasAuthority('ADMIN')")
    public ResponseEntity<ComplaintResponseDto> assign(@PathVariable Long id,
                                                       @Valid @RequestBody ComplaintAssignmentDto assignment) {
        return ResponseEntity.ok(complaintService.assignComplaint(id, assignment));
    }

    @PutMapping("/{id}")
    @PreAuthorize("hasAnyAuthority('ADMIN', 'EMPLOYEE', 'CUSTOMER')")
    public ResponseEntity<ComplaintResponseDto> update(@PathVariable Long id,
                                                       @Valid @RequestBody ComplaintUpdateDto updateDto) {
        return ResponseEntity.ok(complaintService.updateComplaint(id, updateDto));
    }

    @GetMapping("/{id}")
    @PreAuthorize("hasAnyAuthority('ADMIN', 'EMPLOYEE', 'CUSTOMER')")
    public ResponseEntity<ComplaintResponseDto> getById(@PathVariable Long id) {
        return ResponseEntity.ok(complaintService.getById(id));
    }

    @GetMapping
    @PreAuthorize("hasAuthority('ADMIN')")
    public ResponseEntity<Page<ComplaintResponseDto>> list(
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "10") int size,
            @RequestParam(defaultValue = "createdDate") String sortBy,
            @RequestParam(defaultValue = "DESC") Sort.Direction direction) {
        Pageable pageable = PageRequest.of(page, size, Sort.by(direction, sortBy));
        return ResponseEntity.ok(complaintService.list(pageable));
    }

    @GetMapping("/my")
    @PreAuthorize("hasAuthority('CUSTOMER')")
    public ResponseEntity<Page<ComplaintResponseDto>> getMyComplaints(
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "10") int size,
            Authentication authentication) {
        String username = authentication.getName();
        Pageable pageable = PageRequest.of(page, size, Sort.by(Sort.Direction.DESC, "createdDate"));
        return ResponseEntity.ok(complaintService.getCustomerComplaints(username, pageable));
    }

    @GetMapping("/assigned")
    @PreAuthorize("hasAuthority('EMPLOYEE')")
    public ResponseEntity<Page<ComplaintResponseDto>> getAssignedComplaints(
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "10") int size,
            Authentication authentication) {
        String username = authentication.getName();
        Pageable pageable = PageRequest.of(page, size, Sort.by(Sort.Direction.DESC, "createdDate"));
        return ResponseEntity.ok(complaintService.getEmployeeComplaints(username, pageable));
    }

    @PostMapping("/search")
    @PreAuthorize("hasAnyAuthority('ADMIN', 'EMPLOYEE')")
    public ResponseEntity<Page<ComplaintResponseDto>> search(
            @RequestBody ComplaintSearchCriteria criteria,
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "10") int size) {
        Pageable pageable = PageRequest.of(page, size);
        return ResponseEntity.ok(complaintService.search(criteria, pageable));
    }
}
