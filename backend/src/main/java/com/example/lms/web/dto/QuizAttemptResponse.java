package com.example.lms.web.dto;

import com.example.lms.domain.QuizAttempt;

import java.time.LocalDateTime;

public record QuizAttemptResponse(
        Long id,
        Long quizId,
        Long studentId,
        LocalDateTime startedAt,
        LocalDateTime submittedAt,
        Double score
) {

    public static QuizAttemptResponse from(QuizAttempt attempt) {
        return new QuizAttemptResponse(
                attempt.getId(),
                attempt.getQuiz().getId(),
                attempt.getStudent().getId(),
                attempt.getStartedAt(),
                attempt.getSubmittedAt(),
                attempt.getScore()
        );
    }
}
