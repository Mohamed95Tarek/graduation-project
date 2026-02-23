package com.example.lms.web.dto;

import com.example.lms.domain.Enrollment;
import com.example.lms.domain.EnrollmentStatus;

import java.time.LocalDateTime;

public record EnrollmentResponse(
        Long id,
        Long courseId,
        String courseTitle,
        Long studentId,
        String studentName,
        EnrollmentStatus status,
        LocalDateTime enrolledAt
) {

    public static EnrollmentResponse from(Enrollment enrollment) {
        return new EnrollmentResponse(
                enrollment.getId(),
                enrollment.getCourse().getId(),
                enrollment.getCourse().getTitle(),
                enrollment.getStudent().getId(),
                enrollment.getStudent().getName(),
                enrollment.getStatus(),
                enrollment.getEnrolledAt()
        );
    }
}
