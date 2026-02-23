package com.example.lms.web.dto;

import com.example.lms.domain.QuestionType;
import com.example.lms.domain.QuizQuestion;

public record QuizQuestionResponse(
        Long id,
        QuestionType type,
        String prompt,
        String optionsJson,
        Integer orderIndex
) {

    public static QuizQuestionResponse from(QuizQuestion question) {
        return new QuizQuestionResponse(
                question.getId(),
                question.getType(),
                question.getPrompt(),
                question.getOptionsJson(),
                question.getOrderIndex()
        );
    }
}
