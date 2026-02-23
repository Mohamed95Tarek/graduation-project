package com.example.lms.repository;

import com.example.lms.domain.Course;
import com.example.lms.domain.Enrollment;
import com.example.lms.domain.User;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;
import java.util.Optional;

public interface EnrollmentRepository extends JpaRepository<Enrollment, Long> {
    List<Enrollment> findByCourse(Course course);
    List<Enrollment> findByStudent(User student);
    Optional<Enrollment> findByCourseAndStudent(Course course, User student);
    boolean existsByCourseAndStudent(Course course, User student);
}
