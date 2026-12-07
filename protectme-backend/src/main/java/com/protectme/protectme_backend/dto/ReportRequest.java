package com.protectme.protectme_backend.dto;

import com.protectme.protectme_backend.model.Report;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Size;

public record ReportRequest(
        @NotBlank String title,
        @NotBlank @Size(max = 2000) String description,
        @NotNull Report.ScamType scamType,
        String region,
        String contactOrLink) {
}