package com.example.lms.web.controller;

import com.example.lms.service.SettingsService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import java.util.Map;

@RestController
@RequestMapping("/admin/settings")
@RequiredArgsConstructor
public class SettingsController {

    private final SettingsService settingsService;

    @PreAuthorize("hasRole('ADMIN')")
    @GetMapping
    public Map<String, String> getAll() {
        return settingsService.getAll();
    }

    @PreAuthorize("hasRole('ADMIN')")
    @PutMapping
    public ResponseEntity<Map<String, String>> updateAll(@RequestBody Map<String, String> settings) {
        return ResponseEntity.ok(settingsService.updateAll(settings));
    }
}
