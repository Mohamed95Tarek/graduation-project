package com.example.lms.repository;

import com.example.lms.domain.Assignment;
import com.example.lms.domain.Course;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface AssignmentRepository extends JpaRepository<Assignment, Long> {
    List<Assignment> findByCourse(Course course);
}
