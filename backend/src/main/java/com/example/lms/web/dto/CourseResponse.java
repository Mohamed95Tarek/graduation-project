package com.example.lms.web.dto;

import com.example.lms.domain.Course;

import java.time.LocalDateTime;

public record CourseResponse(
        Long id,
        String title,
        String description,
        String level,
        String subject,
        String term,
        String section,
        boolean published,
        Long instructorId,
        String instructorName,
        LocalDateTime createdAt
) {

    public static CourseResponse from(Course course) {
        return new CourseResponse(
                course.getId(),
                course.getTitle(),
                course.getDescription(),
                course.getLevel(),
                course.getSubject(),
                course.getTerm(),
                course.getSection(),
                course.isPublished(),
                course.getInstructor() != null ? course.getInstructor().getId() : null,
                course.getInstructor() != null ? course.getInstructor().getName() : null,
                course.getCreatedAt()
        );
    }
}
