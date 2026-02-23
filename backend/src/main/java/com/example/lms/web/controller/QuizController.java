package com.example.lms.web.controller;

import com.example.lms.domain.QuizAttempt;
import com.example.lms.service.QuizService;
import com.example.lms.web.dto.*;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/quizzes")
@RequiredArgsConstructor
public class QuizController {

    private final QuizService quizService;

    @PreAuthorize("hasRole('INSTRUCTOR')")
    @PostMapping("/{courseId}")
    public ResponseEntity<QuizResponse> create(@PathVariable Long courseId,
                                               @Valid @RequestBody QuizRequest request) {
        return ResponseEntity.ok(QuizResponse.from(quizService.create(courseId, request)));
    }

    @PreAuthorize("hasRole('INSTRUCTOR')")
    @PostMapping("/{quizId}/questions")
    public ResponseEntity<QuizQuestionResponse> addQuestion(@PathVariable Long quizId,
                                                            @Valid @RequestBody QuizQuestionRequest request) {
        return ResponseEntity.ok(QuizQuestionResponse.from(quizService.addQuestion(quizId, request)));
    }

    @GetMapping("/course/{courseId}")
    public List<QuizResponse> list(@PathVariable Long courseId) {
        return quizService.listByCourse(courseId).stream().map(QuizResponse::from).toList();
    }

    @GetMapping("/{quizId}/questions")
    public List<QuizQuestionResponse> questions(@PathVariable Long quizId) {
        return quizService.getQuestions(quizId).stream().map(QuizQuestionResponse::from).toList();
    }

    @PreAuthorize("hasRole('STUDENT')")
    @PostMapping("/{quizId}/attempts/start")
    public ResponseEntity<QuizAttemptResponse> startAttempt(@PathVariable Long quizId, Authentication auth) {
        return ResponseEntity.ok(QuizAttemptResponse.from(quizService.startAttempt(quizId, auth.getName())));
    }

    @PreAuthorize("hasRole('STUDENT')")
    @PostMapping("/{quizId}/attempts/{attemptId}/submit")
    public ResponseEntity<QuizAttemptResponse> submitAttempt(@PathVariable Long quizId,
                                                             @PathVariable Long attemptId,
                                                             @RequestParam Double score,
                                                             Authentication auth) {
        QuizAttempt attempt = quizService.submitAttempt(quizId, attemptId, score, auth.getName());
        if (attempt == null) {
            return ResponseEntity.badRequest().build();
        }
        return ResponseEntity.ok(QuizAttemptResponse.from(attempt));
    }
}
