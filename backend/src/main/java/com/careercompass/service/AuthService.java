package com.careercompass.service;

import com.careercompass.auth.JwtUtil;
import com.careercompass.dto.*;
import com.careercompass.model.LoginEvent;
import com.careercompass.model.User;
import com.careercompass.repository.LoginEventRepository;
import com.careercompass.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

@Service
@RequiredArgsConstructor
public class AuthService {

    private final UserRepository userRepository;
    private final PasswordEncoder passwordEncoder;
    private final JwtUtil jwtUtil;
    private final LoginEventRepository loginEventRepository;

    @SuppressWarnings("null")
    public AuthResponse register(RegisterRequest req) {
        String email = req.getEmail().trim().toLowerCase();
        if (userRepository.existsByEmail(email)) {
            throw new RuntimeException("User already exists. Please sign in.");
        }

        User user = User.builder()
                .name(req.getName().trim())
                .email(email)
                .password(passwordEncoder.encode(req.getPassword()))
                .role(User.Role.STUDENT)
                .build();
        user = userRepository.save(user);

        String token = jwtUtil.generateToken(user.getId(), email, user.getRole().name());
        return buildResponse(token, user);
    }

    @SuppressWarnings("null")
    public AuthResponse login(LoginRequest req) {
        String email = req.getEmail().trim().toLowerCase();
        User user = userRepository.findByEmail(email)
                .orElseThrow(() -> new RuntimeException("Account not found. Please register first."));

        if (!passwordEncoder.matches(req.getPassword(), user.getPassword())) {
            throw new RuntimeException("Incorrect password.");
        }

        // Record login event
        loginEventRepository.save(LoginEvent.builder().email(email).build());

        String token = jwtUtil.generateToken(user.getId(), email, user.getRole().name());
        return buildResponse(token, user);
    }

    public AuthResponse.UserDTO me(User user) {
        return AuthResponse.UserDTO.builder()
                .id(user.getId())
                .name(user.getName())
                .email(user.getEmail())
                .role(user.getRole().name().toLowerCase())
                .build();
    }

    private AuthResponse buildResponse(String token, User user) {
        return AuthResponse.builder()
                .token(token)
                .user(AuthResponse.UserDTO.builder()
                        .id(user.getId())
                        .name(user.getName())
                        .email(user.getEmail())
                        .role(user.getRole().name().toLowerCase())
                        .build())
                .build();
    }
}
