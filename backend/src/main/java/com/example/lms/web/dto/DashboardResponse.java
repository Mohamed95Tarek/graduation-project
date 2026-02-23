package com.example.lms.web.dto;

public sealed interface DashboardResponse {

    record AdminDashboard(
            long totalUsers,
            long totalStudents,
            long totalInstructors,
            long totalAdmins,
            long totalCourses
    ) implements DashboardResponse {}

    record InstructorDashboard(
            long courses,
            long assignments,
            long enrollments,
            long submissions
    ) implements DashboardResponse {}

    record StudentDashboard(
            long enrollments,
            long assignments,
            long submissions
    ) implements DashboardResponse {}
}
