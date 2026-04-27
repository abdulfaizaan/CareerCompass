package com.careercompass.controller;

import com.careercompass.dto.RecommendationResponse;
import com.careercompass.model.User;
import com.careercompass.service.RecommendationService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/recommendations")
@RequiredArgsConstructor
public class RecommendationController {

    private final RecommendationService recommendationService;

    @PostMapping("/compute")
    public ResponseEntity<List<RecommendationResponse>> compute(@AuthenticationPrincipal User user) {
        return ResponseEntity.ok(recommendationService.compute(user));
    }

    @GetMapping
    public ResponseEntity<List<RecommendationResponse>> get(@AuthenticationPrincipal User user) {
        return ResponseEntity.ok(recommendationService.getRecommendations(user));
    }
}
