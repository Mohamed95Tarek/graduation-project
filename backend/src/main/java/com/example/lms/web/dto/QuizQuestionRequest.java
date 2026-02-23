package com.example.lms.web.dto;

import com.example.lms.domain.QuestionType;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;

public record QuizQuestionRequest(
        @NotNull QuestionType type,
        @NotBlank String prompt,
        String optionsJson,
        String correctAnswer,
        Integer orderIndex
) {}
