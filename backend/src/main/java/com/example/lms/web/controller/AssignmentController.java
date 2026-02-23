package com.example.lms.web.controller;

import com.example.lms.service.AssignmentService;
import com.example.lms.web.dto.AssignmentRequest;
import com.example.lms.web.dto.AssignmentResponse;
import com.example.lms.web.dto.SubmissionResponse;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

import java.io.IOException;
import java.util.List;

@RestController
@RequestMapping("/assignments")
@RequiredArgsConstructor
public class AssignmentController {

    private final AssignmentService assignmentService;

    @PreAuthorize("hasRole('INSTRUCTOR')")
    @PostMapping("/{courseId}")
    public ResponseEntity<AssignmentResponse> create(@PathVariable Long courseId,
                                                     @Valid @RequestBody AssignmentRequest request) {
        return ResponseEntity.ok(AssignmentResponse.from(assignmentService.create(courseId, request)));
    }

    @GetMapping("/course/{courseId}")
    public List<AssignmentResponse> list(@PathVariable Long courseId) {
        return assignmentService.listByCourse(courseId).stream()
                .map(AssignmentResponse::from).toList();
    }

    @PreAuthorize("hasRole('STUDENT')")
    @PostMapping("/{assignmentId}/submit")
    public ResponseEntity<SubmissionResponse> submit(@PathVariable Long assignmentId,
                                                     @RequestParam("file") MultipartFile file,
                                                     Authentication auth) throws IOException {
        return ResponseEntity.ok(SubmissionResponse.from(
                assignmentService.submit(assignmentId, file, auth.getName())));
    }

    @PreAuthorize("hasRole('INSTRUCTOR')")
    @GetMapping("/{assignmentId}/submissions")
    public List<SubmissionResponse> submissions(@PathVariable Long assignmentId) {
        return assignmentService.getSubmissions(assignmentId).stream()
                .map(SubmissionResponse::from).toList();
    }
}
