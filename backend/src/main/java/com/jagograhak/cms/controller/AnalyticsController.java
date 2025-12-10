package com.jagograhak.cms.controller;

import com.jagograhak.cms.repository.ComplaintRepository;
import java.util.Map;
import java.util.stream.Collectors;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/analytics")
public class AnalyticsController {

    private final ComplaintRepository complaintRepository;

    public AnalyticsController(ComplaintRepository complaintRepository) {
        this.complaintRepository = complaintRepository;
    }

    @GetMapping("/counts")
    @PreAuthorize("hasAuthority('ADMIN')")
    public ResponseEntity<Map<String, Object>> getCounts() {
        Map<String, Long> byStatus = complaintRepository.findAll().stream()
                .collect(Collectors.groupingBy(c -> c.getStatus() == null ? "UNKNOWN" : c.getStatus(), Collectors.counting()));
        Map<String, Long> byPriority = complaintRepository.findAll().stream()
                .collect(Collectors.groupingBy(c -> c.getPriority() == null ? "UNKNOWN" : c.getPriority(), Collectors.counting()));
        Map<String, Long> byIssue = complaintRepository.findAll().stream()
                .collect(Collectors.groupingBy(c -> c.getIssueType() == null ? "UNKNOWN" : c.getIssueType(), Collectors.counting()));
        return ResponseEntity.ok(Map.of("status", byStatus, "priority", byPriority, "issueType", byIssue));
    }
}

