package com.example.lms.web.controller;

import com.example.lms.service.AnnouncementService;
import com.example.lms.web.dto.AnnouncementRequest;
import com.example.lms.web.dto.AnnouncementResponse;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/announcements")
@RequiredArgsConstructor
public class AnnouncementController {

    private final AnnouncementService announcementService;

    @PreAuthorize("hasAnyRole('INSTRUCTOR','ADMIN')")
    @PostMapping("/{courseId}")
    public ResponseEntity<AnnouncementResponse> post(@PathVariable Long courseId,
                                                     @Valid @RequestBody AnnouncementRequest request,
                                                     Authentication auth) {
        return ResponseEntity.ok(AnnouncementResponse.from(
                announcementService.create(courseId, request, auth.getName())));
    }

    @GetMapping("/{courseId}")
    public List<AnnouncementResponse> list(@PathVariable Long courseId) {
        return announcementService.listByCourse(courseId).stream()
                .map(AnnouncementResponse::from).toList();
    }
}
