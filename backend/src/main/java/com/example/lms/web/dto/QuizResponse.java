package com.example.lms.web.dto;

import com.example.lms.domain.Quiz;

import java.time.LocalDateTime;

public record QuizResponse(
        Long id,
        Long courseId,
        String title,
        LocalDateTime availableFrom,
        LocalDateTime dueAt,
        Integer timeLimitMinutes,
        Integer maxPoints
) {

    public static QuizResponse from(Quiz quiz) {
        return new QuizResponse(
                quiz.getId(),
                quiz.getCourse().getId(),
                quiz.getTitle(),
                quiz.getAvailableFrom(),
                quiz.getDueAt(),
                quiz.getTimeLimitMinutes(),
                quiz.getMaxPoints()
        );
    }
}
