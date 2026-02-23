package com.example.lms.web.controller;

import com.example.lms.service.CourseService;
import com.example.lms.web.dto.CourseRequest;
import com.example.lms.web.dto.CourseResponse;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/courses")
@RequiredArgsConstructor
public class CourseController {

    private final CourseService courseService;

    @PreAuthorize("hasAnyRole('INSTRUCTOR','ADMIN')")
    @PostMapping
    public ResponseEntity<CourseResponse> create(@Valid @RequestBody CourseRequest request, Authentication auth) {
        boolean isInstructor = auth != null && auth.getAuthorities().stream()
                .anyMatch(a -> a.getAuthority().equals("ROLE_INSTRUCTOR"));
        return ResponseEntity.ok(CourseResponse.from(
                courseService.create(request, auth != null ? auth.getName() : null, isInstructor)));
    }

    @GetMapping
    public List<CourseResponse> list(Authentication auth) {
        boolean isInstructor = auth != null && auth.getAuthorities().stream()
                .anyMatch(a -> a.getAuthority().equals("ROLE_INSTRUCTOR"));
        return courseService.list(auth != null ? auth.getName() : null, isInstructor)
                .stream().map(CourseResponse::from).toList();
    }

    @GetMapping("/{id}")
    public ResponseEntity<CourseResponse> get(@PathVariable Long id) {
        return ResponseEntity.ok(CourseResponse.from(courseService.getById(id)));
    }

    @PreAuthorize("hasAnyRole('ADMIN', 'INSTRUCTOR')")
    @PutMapping("/{id}")
    public ResponseEntity<CourseResponse> update(@PathVariable Long id, @Valid @RequestBody CourseRequest request) {
        return ResponseEntity.ok(CourseResponse.from(courseService.update(id, request)));
    }

    @PreAuthorize("hasRole('ADMIN')")
    @PostMapping("/{id}/assign-instructor/{instructorId}")
    public ResponseEntity<CourseResponse> assignInstructor(@PathVariable Long id, @PathVariable Long instructorId) {
        return ResponseEntity.ok(CourseResponse.from(courseService.assignInstructor(id, instructorId)));
    }

    @PreAuthorize("hasAnyRole('ADMIN', 'INSTRUCTOR')")
    @DeleteMapping("/{id}")
    public ResponseEntity<Void> delete(@PathVariable Long id) {
        courseService.delete(id);
        return ResponseEntity.ok().build();
    }
}
