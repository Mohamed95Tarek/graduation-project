package com.example.lms.service;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;
import org.springframework.util.StringUtils;
import org.springframework.web.multipart.MultipartFile;

import java.io.IOException;
import java.nio.file.Files;
import java.nio.file.Path;
import java.nio.file.Paths;
import java.nio.file.StandardCopyOption;
import java.util.UUID;

@Service
public class FileStorageService {

    private final Path storagePath;

    public FileStorageService(@Value("${file.storage.location:uploads}") String storageLocation) throws IOException {
        this.storagePath = Paths.get(storageLocation).toAbsolutePath().normalize();
        Files.createDirectories(this.storagePath);
    }

    public String store(MultipartFile file, String prefix) throws IOException {
        String original = StringUtils.cleanPath(file.getOriginalFilename());
        String filename = prefix + "_" + UUID.randomUUID() + "_" + original;
        Path target = storagePath.resolve(filename);
        Files.copy(file.getInputStream(), target, StandardCopyOption.REPLACE_EXISTING);
        return target.toString();
    }
}
