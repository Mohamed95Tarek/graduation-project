package com.example.lms.service;

import com.example.lms.domain.Course;
import com.example.lms.domain.Module;
import com.example.lms.domain.Resource;
import com.example.lms.exception.ResourceNotFoundException;
import com.example.lms.repository.CourseRepository;
import com.example.lms.repository.ModuleRepository;
import com.example.lms.repository.ResourceRepository;
import com.example.lms.web.dto.ModuleRequest;
import com.example.lms.web.dto.ResourceRequest;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
@RequiredArgsConstructor
public class ModuleResourceService {

    private final ModuleRepository moduleRepository;
    private final CourseRepository courseRepository;
    private final ResourceRepository resourceRepository;

    public Module addModule(Long courseId, ModuleRequest request) {
        Course course = courseRepository.findById(courseId)
                .orElseThrow(() -> new ResourceNotFoundException("Course", courseId));
        Module module = Module.builder()
                .course(course)
                .title(request.title())
                .orderIndex(request.orderIndex())
                .build();
        return moduleRepository.save(module);
    }

    public List<Module> listModules(Long courseId) {
        Course course = courseRepository.findById(courseId)
                .orElseThrow(() -> new ResourceNotFoundException("Course", courseId));
        return moduleRepository.findByCourseOrderByOrderIndexAsc(course);
    }

    public Resource addResource(Long moduleId, ResourceRequest request) {
        Module module = moduleRepository.findById(moduleId)
                .orElseThrow(() -> new ResourceNotFoundException("Module", moduleId));
        Resource resource = Resource.builder()
                .module(module)
                .type(request.type())
                .url(request.url())
                .durationSeconds(request.durationSeconds())
                .orderIndex(request.orderIndex())
                .build();
        return resourceRepository.save(resource);
    }

    public List<Resource> listResources(Long moduleId) {
        Module module = moduleRepository.findById(moduleId)
                .orElseThrow(() -> new ResourceNotFoundException("Module", moduleId));
        return resourceRepository.findByModuleOrderByOrderIndexAsc(module);
    }
}
