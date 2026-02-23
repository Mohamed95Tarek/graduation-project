package com.example.lms.service;

import com.example.lms.domain.Role;
import com.example.lms.domain.User;
import com.example.lms.repository.*;
import com.example.lms.web.dto.DashboardResponse;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

@Service
@RequiredArgsConstructor
public class DashboardService {

    private final CourseRepository courseRepository;
    private final EnrollmentRepository enrollmentRepository;
    private final AssignmentRepository assignmentRepository;
    private final SubmissionRepository submissionRepository;
    private final UserRepository userRepository;

    public DashboardResponse.AdminDashboard adminDashboard() {
        return new DashboardResponse.AdminDashboard(
                userRepository.count(),
                userRepository.countByRole(Role.STUDENT),
                userRepository.countByRole(Role.INSTRUCTOR),
                userRepository.countByRole(Role.ADMIN),
                courseRepository.count()
        );
    }

    public DashboardResponse.InstructorDashboard instructorDashboard(String email) {
        User instructor = userRepository.findByEmail(email).orElseThrow();
        var courses = courseRepository.findByInstructor(instructor);
        long assignments = courses.stream()
                .mapToLong(c -> assignmentRepository.findByCourse(c).size())
                .sum();
        long enrollments = courses.stream()
                .mapToLong(c -> enrollmentRepository.findByCourse(c).size())
                .sum();
        long submissions = courses.stream()
                .mapToLong(c -> assignmentRepository.findByCourse(c).stream()
                        .mapToLong(a -> submissionRepository.findByAssignment(a).size())
                        .sum())
                .sum();
        return new DashboardResponse.InstructorDashboard(
                courses.size(), assignments, enrollments, submissions
        );
    }

    public DashboardResponse.StudentDashboard studentDashboard(String email) {
        User student = userRepository.findByEmail(email).orElseThrow();
        var enrollments = enrollmentRepository.findByStudent(student);
        long assignments = enrollments.stream()
                .mapToLong(e -> assignmentRepository.findByCourse(e.getCourse()).size())
                .sum();
        long submissions = enrollments.stream()
                .mapToLong(e -> assignmentRepository.findByCourse(e.getCourse()).stream()
                        .mapToLong(a -> submissionRepository.findByAssignmentAndStudent(a, student).isPresent() ? 1 : 0)
                        .sum())
                .sum();
        return new DashboardResponse.StudentDashboard(
                enrollments.size(), assignments, submissions
        );
    }
}
