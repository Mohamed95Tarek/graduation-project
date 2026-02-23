package com.example.lms.web.controller;

import com.example.lms.domain.Enrollment;
import com.example.lms.service.EnrollmentService;
import com.example.lms.web.dto.EnrollmentResponse;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/enrollments")
@RequiredArgsConstructor
public class EnrollmentController {

    private final EnrollmentService enrollmentService;

    @PreAuthorize("hasAnyRole('INSTRUCTOR','ADMIN')")
    @PostMapping("/{courseId}/add/{studentId}")
    public ResponseEntity<EnrollmentResponse> enroll(@PathVariable Long courseId, @PathVariable Long studentId) {
        Enrollment enrollment = enrollmentService.enroll(courseId, studentId);
        if (enrollment == null) {
            return ResponseEntity.badRequest().build();
        }
        return ResponseEntity.ok(EnrollmentResponse.from(enrollment));
    }

    @PreAuthorize("hasRole('STUDENT')")
    @PostMapping("/{courseId}/self")
    public ResponseEntity<EnrollmentResponse> selfEnroll(@PathVariable Long courseId, Authentication auth) {
        Enrollment enrollment = enrollmentService.selfEnroll(courseId, auth.getName());
        if (enrollment == null) {
            return ResponseEntity.badRequest().build();
        }
        return ResponseEntity.ok(EnrollmentResponse.from(enrollment));
    }

    @PreAuthorize("hasAnyRole('INSTRUCTOR','ADMIN')")
    @GetMapping("/{courseId}")
    public List<EnrollmentResponse> getCourseEnrollments(@PathVariable Long courseId) {
        return enrollmentService.getCourseEnrollments(courseId).stream()
                .map(EnrollmentResponse::from).toList();
    }

    @GetMapping("/me")
    public List<EnrollmentResponse> myEnrollments(Authentication auth) {
        return enrollmentService.getStudentEnrollments(auth.getName()).stream()
                .map(EnrollmentResponse::from).toList();
    }
}
