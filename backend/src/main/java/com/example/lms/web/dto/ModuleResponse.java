package com.example.lms.web.dto;

import com.example.lms.domain.Module;

public record ModuleResponse(Long id, Long courseId, String title, Integer orderIndex) {

    public static ModuleResponse from(Module module) {
        return new ModuleResponse(
                module.getId(),
                module.getCourse().getId(),
                module.getTitle(),
                module.getOrderIndex()
        );
    }
}
