package com.example.lms.repository;

import com.example.lms.domain.Announcement;
import com.example.lms.domain.Course;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface AnnouncementRepository extends JpaRepository<Announcement, Long> {
    List<Announcement> findByCourseOrderByPostedAtDesc(Course course);
}
