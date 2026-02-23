package com.example.lms.web.dto;

import com.example.lms.domain.Role;
import com.example.lms.domain.User;

public record UserResponse(Long id, String name, String email, Role role, boolean enabled) {

    public static UserResponse from(User user) {
        return new UserResponse(user.getId(), user.getName(), user.getEmail(), user.getRole(), user.isEnabled());
    }
}
