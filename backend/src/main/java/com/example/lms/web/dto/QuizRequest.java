package com.example.lms.web.dto;

import java.time.LocalDateTime;

public record QuizRequest(
        String title,
        LocalDateTime availableFrom,
        LocalDateTime dueAt,
        Integer timeLimitMinutes,
        Integer maxPoints
) {}
