package com.example.lms.web.dto;

public record AuthResponse(String token, String role, String email, Long userId, String name) {}
