package com.example.lms.service;

import com.example.lms.domain.SystemSetting;
import com.example.lms.repository.SystemSettingRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.HashMap;
import java.util.Map;

@Service
@RequiredArgsConstructor
public class SettingsService {

    private final SystemSettingRepository settingRepository;

    public Map<String, String> getAll() {
        Map<String, String> result = new HashMap<>();
        settingRepository.findAll().forEach(s -> result.put(s.getKey(), s.getValue()));
        return result;
    }

    public Map<String, String> updateAll(Map<String, String> settings) {
        settings.forEach((key, value) -> {
            SystemSetting setting = settingRepository.findByKey(key)
                    .orElse(SystemSetting.builder().key(key).build());
            setting.setValue(value);
            settingRepository.save(setting);
        });
        return settings;
    }
}
