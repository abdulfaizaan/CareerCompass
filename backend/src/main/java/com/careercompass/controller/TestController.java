package com.careercompass.controller;

import com.careercompass.dto.*;
import com.careercompass.model.User;
import com.careercompass.service.TestService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/tests")
@RequiredArgsConstructor
public class TestController {

    private final TestService testService;

    @GetMapping("/catalog")
    public ResponseEntity<?> catalog() {
        return ResponseEntity.ok(testService.getCatalog());
    }

    @PostMapping("/generate")
    public ResponseEntity<List<QuestionDTO>> generate(@RequestBody Map<String, Object> body) {
        @SuppressWarnings("unchecked")
        List<String> domains = (List<String>) body.getOrDefault("domains", List.of());
        int count = body.containsKey("count") ? ((Number) body.get("count")).intValue() : 10;
        String seed = (String) body.getOrDefault("seed", null);
        return ResponseEntity.ok(testService.generateTest(domains, count, seed));
    }

    @PostMapping("/submit")
    public ResponseEntity<AttemptResponse> submit(@AuthenticationPrincipal User user, @RequestBody AttemptRequest req) {
        return ResponseEntity.ok(testService.submitAttempt(user, req));
    }

    @GetMapping("/attempts")
    public ResponseEntity<List<AttemptResponse>> attempts(@AuthenticationPrincipal User user) {
        return ResponseEntity.ok(testService.getAttempts(user));
    }

    @GetMapping("/weekly-status")
    public ResponseEntity<Map<String, Object>> weeklyStatus(
            @AuthenticationPrincipal User user,
            @RequestParam String weekKey) {
        boolean taken = testService.isWeeklyTaken(user, weekKey);
        return ResponseEntity.ok(Map.of("taken", taken, "weekKey", weekKey));
    }
}
