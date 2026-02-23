package com.example.lms.service;

import com.example.lms.domain.Department;
import com.example.lms.exception.ResourceNotFoundException;
import com.example.lms.repository.DepartmentRepository;
import com.example.lms.web.dto.DepartmentRequest;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
@RequiredArgsConstructor
public class DepartmentService {

    private final DepartmentRepository departmentRepository;

    public List<Department> list() {
        return departmentRepository.findAll();
    }

    public Department create(DepartmentRequest request) {
        Department dept = Department.builder()
                .name(request.name())
                .head(request.head())
                .description(request.description())
                .build();
        return departmentRepository.save(dept);
    }

    public Department update(Long id, DepartmentRequest request) {
        Department dept = departmentRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Department", id));
        dept.setName(request.name());
        dept.setHead(request.head());
        dept.setDescription(request.description());
        return departmentRepository.save(dept);
    }

    public void delete(Long id) {
        if (!departmentRepository.existsById(id)) {
            throw new ResourceNotFoundException("Department", id);
        }
        departmentRepository.deleteById(id);
    }
}
