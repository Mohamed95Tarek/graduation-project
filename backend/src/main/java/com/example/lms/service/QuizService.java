package com.example.lms.service;

import com.example.lms.domain.*;
import com.example.lms.exception.ResourceNotFoundException;
import com.example.lms.repository.*;
import com.example.lms.web.dto.QuizQuestionRequest;
import com.example.lms.web.dto.QuizRequest;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;
import java.util.List;

@Service
@RequiredArgsConstructor
public class QuizService {

    private final QuizRepository quizRepository;
    private final QuizQuestionRepository questionRepository;
    private final QuizAttemptRepository attemptRepository;
    private final CourseRepository courseRepository;
    private final UserRepository userRepository;

    public Quiz create(Long courseId, QuizRequest request) {
        Course course = courseRepository.findById(courseId)
                .orElseThrow(() -> new ResourceNotFoundException("Course", courseId));
        Quiz quiz = Quiz.builder()
                .course(course)
                .title(request.title())
                .availableFrom(request.availableFrom())
                .dueAt(request.dueAt())
                .timeLimitMinutes(request.timeLimitMinutes())
                .maxPoints(request.maxPoints() == null ? 100 : request.maxPoints())
                .build();
        return quizRepository.save(quiz);
    }

    public QuizQuestion addQuestion(Long quizId, QuizQuestionRequest request) {
        Quiz quiz = quizRepository.findById(quizId)
                .orElseThrow(() -> new ResourceNotFoundException("Quiz", quizId));
        QuizQuestion question = QuizQuestion.builder()
                .quiz(quiz)
                .type(request.type())
                .prompt(request.prompt())
                .optionsJson(request.optionsJson())
                .correctAnswer(request.correctAnswer())
                .orderIndex(request.orderIndex() == null ? 0 : request.orderIndex())
                .build();
        return questionRepository.save(question);
    }

    public List<Quiz> listByCourse(Long courseId) {
        Course course = courseRepository.findById(courseId)
                .orElseThrow(() -> new ResourceNotFoundException("Course", courseId));
        return quizRepository.findByCourse(course);
    }

    public List<QuizQuestion> getQuestions(Long quizId) {
        Quiz quiz = quizRepository.findById(quizId)
                .orElseThrow(() -> new ResourceNotFoundException("Quiz", quizId));
        return questionRepository.findByQuizOrderByOrderIndexAsc(quiz);
    }

    public QuizAttempt startAttempt(Long quizId, String studentEmail) {
        Quiz quiz = quizRepository.findById(quizId)
                .orElseThrow(() -> new ResourceNotFoundException("Quiz", quizId));
        User student = userRepository.findByEmail(studentEmail).orElseThrow();
        QuizAttempt attempt = QuizAttempt.builder()
                .quiz(quiz)
                .student(student)
                .startedAt(LocalDateTime.now())
                .build();
        return attemptRepository.save(attempt);
    }

    public QuizAttempt submitAttempt(Long quizId, Long attemptId, Double score, String studentEmail) {
        QuizAttempt attempt = attemptRepository.findById(attemptId)
                .orElseThrow(() -> new ResourceNotFoundException("QuizAttempt", attemptId));
        if (!attempt.getQuiz().getId().equals(quizId)) {
            return null; // signals bad request
        }
        User student = userRepository.findByEmail(studentEmail).orElseThrow();
        if (!attempt.getStudent().getId().equals(student.getId())) {
            throw new SecurityException("Not authorized to submit this attempt");
        }
        attempt.setScore(score);
        attempt.setSubmittedAt(LocalDateTime.now());
        return attemptRepository.save(attempt);
    }
}
