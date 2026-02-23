package com.example.lms.web.dto;

import com.example.lms.domain.ResourceType;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;

public record ResourceRequest(
        @NotNull ResourceType type,
        String url,
        Integer durationSeconds,
        @NotNull Integer orderIndex
) {}
