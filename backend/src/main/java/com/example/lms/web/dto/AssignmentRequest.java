package com.example.lms.web.dto;

import jakarta.validation.constraints.NotBlank;

import java.time.LocalDateTime;

public record AssignmentRequest(
        @NotBlank String title,
        String description,
        LocalDateTime dueAt,
        Integer maxPoints,
        String latePolicy
) {}
