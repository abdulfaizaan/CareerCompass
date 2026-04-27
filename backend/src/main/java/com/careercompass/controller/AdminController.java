package com.careercompass.controller;

import com.careercompass.dto.AdminSnapshotResponse;
import com.careercompass.service.AdminService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/admin")
@RequiredArgsConstructor
public class AdminController {

    private final AdminService adminService;

    @GetMapping("/dashboard")
    public ResponseEntity<AdminSnapshotResponse> dashboard() {
        return ResponseEntity.ok(adminService.getDashboard());
    }

    @PutMapping("/links")
    public ResponseEntity<Map<String, Object>> saveLinks(@RequestBody Map<String, Object> body) {
        @SuppressWarnings("unchecked")
        List<Map<String, String>> links = (List<Map<String, String>>) body.get("links");
        adminService.saveLinks(links);
        return ResponseEntity.ok(Map.of("ok", true, "source", "api"));
    }

    @PostMapping("/questions/stage")
    public ResponseEntity<Map<String, Object>> stageQuestion(@RequestBody Map<String, Object> body) {
        adminService.stageQuestion(body);
        return ResponseEntity.ok(Map.of("ok", true, "source", "api"));
    }

    @PostMapping("/questions/publish")
    public ResponseEntity<Map<String, Object>> publishStaged() {
        adminService.publishStaged();
        return ResponseEntity.ok(Map.of("ok", true, "source", "api"));
    }
}
