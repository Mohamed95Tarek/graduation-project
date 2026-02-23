package com.example.lms.web.dto;

import jakarta.validation.constraints.NotBlank;

public record CourseRequest(
        @NotBlank String title,
        String description,
        @NotBlank String level,
        @NotBlank String subject,
        @NotBlank String term,
        @NotBlank String section,
        boolean published,
        Long instructorId
) {}
