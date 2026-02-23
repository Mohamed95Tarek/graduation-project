package com.example.lms.repository;

import com.example.lms.domain.Course;
import com.example.lms.domain.Module;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface ModuleRepository extends JpaRepository<Module, Long> {
    List<Module> findByCourseOrderByOrderIndexAsc(Course course);
}
