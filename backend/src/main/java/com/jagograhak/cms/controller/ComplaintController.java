package com.jagograhak.cms.controller;

import com.jagograhak.cms.dto.ComplaintRequestDto;
import com.jagograhak.cms.dto.ComplaintResponseDto;
import com.jagograhak.cms.dto.ComplaintSearchCriteria;
import com.jagograhak.cms.dto.ComplaintStatusUpdateDto;
import com.jagograhak.cms.service.ComplaintService;
import jakarta.validation.Valid;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Pageable;
import org.springframework.data.domain.Sort;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/complaints")
public class ComplaintController {

    private final ComplaintService complaintService;

    public ComplaintController(ComplaintService complaintService) {
        this.complaintService = complaintService;
    }

    @PostMapping("/register")
    @PreAuthorize("hasAnyAuthority('USER','ADMIN')")
    public ResponseEntity<ComplaintResponseDto> register(@Valid @RequestBody ComplaintRequestDto requestDto) {
        return ResponseEntity.ok(complaintService.registerComplaint(requestDto));
    }

    @PatchMapping("/{id}/status")
    @PreAuthorize("hasAuthority('ADMIN')")
    public ResponseEntity<ComplaintResponseDto> updateStatus(@PathVariable Long id,
            @Valid @RequestBody ComplaintStatusUpdateDto statusUpdate) {
        return ResponseEntity.ok(complaintService.updateStatus(id, statusUpdate));
    }

    @GetMapping("/{id}")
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

    @PostMapping("/search")
    @PreAuthorize("hasAuthority('ADMIN')")
    public ResponseEntity<Page<ComplaintResponseDto>> search(
            @RequestBody ComplaintSearchCriteria criteria,
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "10") int size) {
        Pageable pageable = PageRequest.of(page, size);
        return ResponseEntity.ok(complaintService.search(criteria, pageable));
    }
}

