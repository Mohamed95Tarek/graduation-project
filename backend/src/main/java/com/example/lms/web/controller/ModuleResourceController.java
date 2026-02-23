package com.example.lms.web.controller;

import com.example.lms.service.ModuleResourceService;
import com.example.lms.web.dto.ModuleRequest;
import com.example.lms.web.dto.ModuleResponse;
import com.example.lms.web.dto.ResourceRequest;
import com.example.lms.web.dto.ResourceResponse;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/modules")
@RequiredArgsConstructor
public class ModuleResourceController {

    private final ModuleResourceService moduleResourceService;

    @PreAuthorize("hasRole('INSTRUCTOR')")
    @PostMapping("/{courseId}")
    public ResponseEntity<ModuleResponse> addModule(@PathVariable Long courseId,
                                                    @Valid @RequestBody ModuleRequest request) {
        return ResponseEntity.ok(ModuleResponse.from(moduleResourceService.addModule(courseId, request)));
    }

    @GetMapping("/{courseId}")
    public List<ModuleResponse> listModules(@PathVariable Long courseId) {
        return moduleResourceService.listModules(courseId).stream()
                .map(ModuleResponse::from).toList();
    }

    @PreAuthorize("hasRole('INSTRUCTOR')")
    @PostMapping("/{moduleId}/resources")
    public ResponseEntity<ResourceResponse> addResource(@PathVariable Long moduleId,
                                                        @Valid @RequestBody ResourceRequest request) {
        return ResponseEntity.ok(ResourceResponse.from(moduleResourceService.addResource(moduleId, request)));
    }

    @GetMapping("/resources/{moduleId}")
    public List<ResourceResponse> listResources(@PathVariable Long moduleId) {
        return moduleResourceService.listResources(moduleId).stream()
                .map(ResourceResponse::from).toList();
    }
}
