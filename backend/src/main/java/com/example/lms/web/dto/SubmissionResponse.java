package com.example.lms.web.dto;

import com.example.lms.domain.Submission;

import java.time.LocalDateTime;

public record SubmissionResponse(
        Long id,
        Long assignmentId,
        Long studentId,
        String studentName,
        String filePath,
        Double grade,
        String feedback,
        LocalDateTime submittedAt
) {

    public static SubmissionResponse from(Submission submission) {
        return new SubmissionResponse(
                submission.getId(),
                submission.getAssignment().getId(),
                submission.getStudent().getId(),
                submission.getStudent().getName(),
                submission.getFilePath(),
                submission.getGrade(),
                submission.getFeedback(),
                submission.getSubmittedAt()
        );
    }
}
