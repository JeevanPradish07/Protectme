package com.protectme.protectme_backend.dto;

import com.protectme.protectme_backend.model.Report;

import java.time.LocalDateTime;

public record ReportResponse(
        Long id,
        String title,
        String description,
        Report.ScamType scamType,
        String region,
        String contactOrLink,
        LocalDateTime createdAt,
        String reportedBy,
        long upvoteCount,
        boolean upvotedByMe,
        boolean mine) {
}