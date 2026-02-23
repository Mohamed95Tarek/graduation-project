package com.example.lms.service;

import com.example.lms.domain.Role;
import com.example.lms.domain.User;
import com.example.lms.repository.UserRepository;
import com.example.lms.security.JwtService;
import com.example.lms.web.dto.AuthResponse;
import com.example.lms.web.dto.LoginRequest;
import lombok.RequiredArgsConstructor;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

@Service
@RequiredArgsConstructor
public class AuthService {

    private final AuthenticationManager authManager;
    private final UserRepository userRepository;
    private final PasswordEncoder passwordEncoder;
    private final JwtService jwtService;

    public AuthResponse login(LoginRequest request) {
        authManager.authenticate(
                new UsernamePasswordAuthenticationToken(request.email(), request.password())
        );
        User user = userRepository.findByEmail(request.email()).orElseThrow();
        String token = jwtService.generateToken(user);
        return new AuthResponse(token, user.getRole().name(), user.getEmail(), user.getId(), user.getName());
    }

    public AuthResponse me(String email) {
        User user = userRepository.findByEmail(email).orElseThrow();
        return new AuthResponse(null, user.getRole().name(), user.getEmail(), user.getId(), user.getName());
    }

    public AuthResponse registerAdmin(LoginRequest request) {
        if (userRepository.existsByEmail(request.email())) {
            return null;
        }
        User user = User.builder()
                .email(request.email())
                .name("Admin")
                .password(passwordEncoder.encode(request.password()))
                .role(Role.ADMIN)
                .enabled(true)
                .build();
        userRepository.save(user);
        String token = jwtService.generateToken(user);
        return new AuthResponse(token, user.getRole().name(), user.getEmail(), user.getId(), user.getName());
    }
}
