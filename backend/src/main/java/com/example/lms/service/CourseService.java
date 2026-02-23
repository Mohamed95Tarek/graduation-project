package com.example.lms.service;

import com.example.lms.domain.Course;
import com.example.lms.domain.User;
import com.example.lms.exception.ResourceNotFoundException;
import com.example.lms.repository.CourseRepository;
import com.example.lms.repository.UserRepository;
import com.example.lms.web.dto.CourseRequest;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
@RequiredArgsConstructor
public class CourseService {

    private final CourseRepository courseRepository;
    private final UserRepository userRepository;

    public Course create(CourseRequest request, String email, boolean isInstructor) {
        User instructor;
        if (isInstructor) {
            instructor = userRepository.findByEmail(email).orElseThrow();
        } else if (request.instructorId() != null) {
            instructor = userRepository.findById(request.instructorId()).orElseThrow();
        } else {
            instructor = null;
        }
        Course.CourseBuilder builder = Course.builder()
                .title(request.title())
                .description(request.description())
                .level(request.level())
                .subject(request.subject())
                .term(request.term())
                .section(request.section())
                .published(request.published());
        if (instructor != null) builder.instructor(instructor);
        return courseRepository.save(builder.build());
    }

    public List<Course> list(String email, boolean isInstructor) {
        if (isInstructor) {
            User instructor = userRepository.findByEmail(email).orElseThrow();
            return courseRepository.findByInstructor(instructor);
        }
        return courseRepository.findAll();
    }

    public Course getById(Long id) {
        return courseRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Course", id));
    }

    public Course update(Long id, CourseRequest request) {
        Course course = courseRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Course", id));
        course.setTitle(request.title());
        course.setDescription(request.description());
        course.setLevel(request.level());
        course.setSubject(request.subject());
        course.setTerm(request.term());
        course.setSection(request.section());
        course.setPublished(request.published());
        return courseRepository.save(course);
    }

    public Course assignInstructor(Long courseId, Long instructorId) {
        Course course = courseRepository.findById(courseId)
                .orElseThrow(() -> new ResourceNotFoundException("Course", courseId));
        User instructor = userRepository.findById(instructorId)
                .orElseThrow(() -> new ResourceNotFoundException("User", instructorId));
        course.setInstructor(instructor);
        return courseRepository.save(course);
    }

    public void delete(Long id) {
        if (!courseRepository.existsById(id)) {
            throw new ResourceNotFoundException("Course", id);
        }
        courseRepository.deleteById(id);
    }
}
