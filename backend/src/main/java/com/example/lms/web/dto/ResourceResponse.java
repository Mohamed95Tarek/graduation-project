package com.example.lms.web.dto;

import com.example.lms.domain.Resource;
import com.example.lms.domain.ResourceType;

public record ResourceResponse(
        Long id,
        Long moduleId,
        ResourceType type,
        String url,
        Integer durationSeconds,
        Integer orderIndex
) {

    public static ResourceResponse from(Resource resource) {
        return new ResourceResponse(
                resource.getId(),
                resource.getModule().getId(),
                resource.getType(),
                resource.getUrl(),
                resource.getDurationSeconds(),
                resource.getOrderIndex()
        );
    }
}
