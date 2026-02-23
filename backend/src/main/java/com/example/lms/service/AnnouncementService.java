package com.example.lms.service;

import com.example.lms.domain.Announcement;
import com.example.lms.domain.Course;
import com.example.lms.domain.User;
import com.example.lms.exception.ResourceNotFoundException;
import com.example.lms.repository.AnnouncementRepository;
import com.example.lms.repository.CourseRepository;
import com.example.lms.repository.UserRepository;
import com.example.lms.web.dto.AnnouncementRequest;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
@RequiredArgsConstructor
public class AnnouncementService {

    private final AnnouncementRepository announcementRepository;
    private final CourseRepository courseRepository;
    private final UserRepository userRepository;

    public Announcement create(Long courseId, AnnouncementRequest request, String authorEmail) {
        Course course = courseRepository.findById(courseId)
                .orElseThrow(() -> new ResourceNotFoundException("Course", courseId));
        User author = userRepository.findByEmail(authorEmail).orElseThrow();
        Announcement announcement = Announcement.builder()
                .course(course)
                .author(author)
                .title(request.title())
                .body(request.body())
                .build();
        return announcementRepository.save(announcement);
    }

    public List<Announcement> listByCourse(Long courseId) {
        Course course = courseRepository.findById(courseId)
                .orElseThrow(() -> new ResourceNotFoundException("Course", courseId));
        return announcementRepository.findByCourseOrderByPostedAtDesc(course);
    }
}
