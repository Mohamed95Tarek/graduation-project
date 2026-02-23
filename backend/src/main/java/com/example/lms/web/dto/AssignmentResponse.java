package com.example.lms.web.dto;

import com.example.lms.domain.Assignment;

import java.time.LocalDateTime;

public record AssignmentResponse(
        Long id,
        Long courseId,
        String title,
        String description,
        LocalDateTime dueAt,
        Integer maxPoints,
        String latePolicy
) {

    public static AssignmentResponse from(Assignment assignment) {
        return new AssignmentResponse(
                assignment.getId(),
                assignment.getCourse().getId(),
                assignment.getTitle(),
                assignment.getDescription(),
                assignment.getDueAt(),
                assignment.getMaxPoints(),
                assignment.getLatePolicy()
        );
    }
}
