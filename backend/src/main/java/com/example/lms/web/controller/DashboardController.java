package com.example.lms.web.controller;

import com.example.lms.service.DashboardService;
import com.example.lms.web.dto.DashboardResponse;
import lombok.RequiredArgsConstructor;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/dashboard")
@RequiredArgsConstructor
public class DashboardController {

    private final DashboardService dashboardService;

    @PreAuthorize("hasRole('ADMIN')")
    @GetMapping("/admin")
    public DashboardResponse.AdminDashboard admin() {
        return dashboardService.adminDashboard();
    }

    @PreAuthorize("hasRole('INSTRUCTOR')")
    @GetMapping("/instructor")
    public DashboardResponse.InstructorDashboard instructor(Authentication auth) {
        return dashboardService.instructorDashboard(auth.getName());
    }

    @PreAuthorize("hasRole('STUDENT')")
    @GetMapping("/student")
    public DashboardResponse.StudentDashboard student(Authentication auth) {
        return dashboardService.studentDashboard(auth.getName());
    }
}
