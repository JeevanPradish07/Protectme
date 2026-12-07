package com.protectme.protectme_backend.controller;

import com.protectme.protectme_backend.dto.ReportRequest;
import com.protectme.protectme_backend.dto.ReportResponse;
import com.protectme.protectme_backend.service.ReportService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/reports")
@RequiredArgsConstructor
public class ReportController {

    private final ReportService reportService;

    @GetMapping
    public List<ReportResponse> list(@RequestParam(required = false) String type,
                                     @RequestParam(required = false) String region,
                                     @RequestParam(required = false) String search,
                                     Authentication auth) {
        return reportService.list(type, region, search, auth.getName());
    }

    @GetMapping("/mine")
    public List<ReportResponse> mine(Authentication auth) {
        return reportService.mine(auth.getName());
    }

    @GetMapping("/{id}")
    public ReportResponse get(@PathVariable Long id, Authentication auth) {
        return reportService.get(id, auth.getName());
    }

    @PostMapping
    public ResponseEntity<ReportResponse> create(@Valid @RequestBody ReportRequest req, Authentication auth) {
        return ResponseEntity.status(HttpStatus.CREATED).body(reportService.create(req, auth.getName()));
    }

    @PostMapping("/{id}/upvote")
    public ReportResponse upvote(@PathVariable Long id, Authentication auth) {
        return reportService.toggleUpvote(id, auth.getName());
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> delete(@PathVariable Long id, Authentication auth) {
        reportService.delete(id, auth.getName());
        return ResponseEntity.noContent().build();
    }
}
