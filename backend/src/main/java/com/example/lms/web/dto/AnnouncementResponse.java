package com.example.lms.web.dto;

import com.example.lms.domain.Announcement;

import java.time.LocalDateTime;

public record AnnouncementResponse(
        Long id,
        Long courseId,
        String title,
        String body,
        String authorName,
        LocalDateTime postedAt
) {

    public static AnnouncementResponse from(Announcement announcement) {
        return new AnnouncementResponse(
                announcement.getId(),
                announcement.getCourse().getId(),
                announcement.getTitle(),
                announcement.getBody(),
                announcement.getAuthor().getName(),
                announcement.getPostedAt()
        );
    }
}
