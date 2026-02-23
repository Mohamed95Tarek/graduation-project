package com.example.lms.service;

import com.example.lms.domain.Course;
import com.example.lms.domain.Enrollment;
import com.example.lms.domain.EnrollmentStatus;
import com.example.lms.domain.User;
import com.example.lms.exception.ResourceNotFoundException;
import com.example.lms.repository.CourseRepository;
import com.example.lms.repository.EnrollmentRepository;
import com.example.lms.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
@RequiredArgsConstructor
public class EnrollmentService {

    private final EnrollmentRepository enrollmentRepository;
    private final CourseRepository courseRepository;
    private final UserRepository userRepository;

    public Enrollment enroll(Long courseId, Long studentId) {
        Course course = courseRepository.findById(courseId)
                .orElseThrow(() -> new ResourceNotFoundException("Course", courseId));
        User student = userRepository.findById(studentId)
                .orElseThrow(() -> new ResourceNotFoundException("User", studentId));
        if (enrollmentRepository.existsByCourseAndStudent(course, student)) {
            return null;
        }
        Enrollment enrollment = Enrollment.builder()
                .course(course)
                .student(student)
                .status(EnrollmentStatus.ACTIVE)
                .build();
        return enrollmentRepository.save(enrollment);
    }

    public Enrollment selfEnroll(Long courseId, String studentEmail) {
        Course course = courseRepository.findById(courseId)
                .orElseThrow(() -> new ResourceNotFoundException("Course", courseId));
        User student = userRepository.findByEmail(studentEmail).orElseThrow();
        if (enrollmentRepository.existsByCourseAndStudent(course, student)) {
            return null;
        }
        Enrollment enrollment = Enrollment.builder()
                .course(course)
                .student(student)
                .status(EnrollmentStatus.PENDING)
                .build();
        return enrollmentRepository.save(enrollment);
    }

    public List<Enrollment> getCourseEnrollments(Long courseId) {
        Course course = courseRepository.findById(courseId)
                .orElseThrow(() -> new ResourceNotFoundException("Course", courseId));
        return enrollmentRepository.findByCourse(course);
    }

    public List<Enrollment> getStudentEnrollments(String email) {
        User student = userRepository.findByEmail(email).orElseThrow();
        return enrollmentRepository.findByStudent(student);
    }
}
