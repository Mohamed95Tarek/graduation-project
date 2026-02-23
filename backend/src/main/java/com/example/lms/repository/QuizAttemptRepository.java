package com.example.lms.repository;

import com.example.lms.domain.Quiz;
import com.example.lms.domain.QuizAttempt;
import com.example.lms.domain.User;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;
import java.util.Optional;

public interface QuizAttemptRepository extends JpaRepository<QuizAttempt, Long> {
    List<QuizAttempt> findByQuiz(Quiz quiz);
    List<QuizAttempt> findByStudent(User student);
    Optional<QuizAttempt> findTopByQuizAndStudentOrderByStartedAtDesc(Quiz quiz, User student);
}
