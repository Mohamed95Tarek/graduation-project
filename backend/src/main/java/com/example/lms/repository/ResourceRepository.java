package com.example.lms.repository;

import com.example.lms.domain.Module;
import com.example.lms.domain.Resource;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface ResourceRepository extends JpaRepository<Resource, Long> {
    List<Resource> findByModuleOrderByOrderIndexAsc(Module module);
}
