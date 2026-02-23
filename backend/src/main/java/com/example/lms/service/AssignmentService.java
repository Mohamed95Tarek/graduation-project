package com.example.lms.service;

import com.example.lms.domain.Assignment;
import com.example.lms.domain.Course;
import com.example.lms.domain.Submission;
import com.example.lms.domain.User;
import com.example.lms.exception.ResourceNotFoundException;
import com.example.lms.repository.AssignmentRepository;
import com.example.lms.repository.CourseRepository;
import com.example.lms.repository.SubmissionRepository;
import com.example.lms.repository.UserRepository;
import com.example.lms.web.dto.AssignmentRequest;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.web.multipart.MultipartFile;

import java.io.IOException;
import java.util.List;

@Service
@RequiredArgsConstructor
public class AssignmentService {

    private final AssignmentRepository assignmentRepository;
    private final CourseRepository courseRepository;
    private final SubmissionRepository submissionRepository;
    private final UserRepository userRepository;
    private final FileStorageService fileStorageService;

    public Assignment create(Long courseId, AssignmentRequest request) {
        Course course = courseRepository.findById(courseId)
                .orElseThrow(() -> new ResourceNotFoundException("Course", courseId));
        Assignment assignment = Assignment.builder()
                .course(course)
                .title(request.title())
                .description(request.description())
                .dueAt(request.dueAt())
                .maxPoints(request.maxPoints() == null ? 100 : request.maxPoints())
                .latePolicy(request.latePolicy())
                .build();
        return assignmentRepository.save(assignment);
    }

    public List<Assignment> listByCourse(Long courseId) {
        Course course = courseRepository.findById(courseId)
                .orElseThrow(() -> new ResourceNotFoundException("Course", courseId));
        return assignmentRepository.findByCourse(course);
    }

    public Submission submit(Long assignmentId, MultipartFile file, String studentEmail) throws IOException {
        Assignment assignment = assignmentRepository.findById(assignmentId)
                .orElseThrow(() -> new ResourceNotFoundException("Assignment", assignmentId));
        User student = userRepository.findByEmail(studentEmail).orElseThrow();
        String path = fileStorageService.store(file, "assignment" + assignmentId);
        Submission submission = submissionRepository.findByAssignmentAndStudent(assignment, student)
                .orElse(Submission.builder()
                        .assignment(assignment)
                        .student(student)
                        .build());
        submission.setFilePath(path);
        submission.setGrade(null);
        submission.setFeedback(null);
        return submissionRepository.save(submission);
    }

    public List<Submission> getSubmissions(Long assignmentId) {
        Assignment assignment = assignmentRepository.findById(assignmentId)
                .orElseThrow(() -> new ResourceNotFoundException("Assignment", assignmentId));
        return submissionRepository.findByAssignment(assignment);
    }
}
