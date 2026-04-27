package com.careercompass.controller;

import com.careercompass.dto.ProfileRequest;
import com.careercompass.model.User;
import com.careercompass.service.ProfileService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.*;

import java.util.Map;

@RestController
@RequestMapping("/api/profile")
@RequiredArgsConstructor
public class ProfileController {

    private final ProfileService profileService;

    @GetMapping
    public ResponseEntity<?> getProfile(@AuthenticationPrincipal User user) {
        Map<String, Object> profile = profileService.getProfile(user);
        if (profile == null) return ResponseEntity.noContent().build();
        return ResponseEntity.ok(profile);
    }

    @PutMapping
    public ResponseEntity<?> saveProfile(@AuthenticationPrincipal User user, @RequestBody ProfileRequest req) {
        return ResponseEntity.ok(profileService.saveProfile(user, req));
    }
}
