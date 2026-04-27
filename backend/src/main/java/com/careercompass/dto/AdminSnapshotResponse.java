package com.careercompass.dto;

import lombok.*;
import java.util.List;
import java.util.Map;

@Getter @Setter @NoArgsConstructor @AllArgsConstructor @Builder
public class AdminSnapshotResponse {
    private String source;
    private SummaryDTO summary;
    private List<UserRow> users;
    private List<Map<String, Object>> tests;
    private List<Map<String, Object>> questionBank;
    private List<Map<String, Object>> stagedQuestions;
    private List<Map<String, Object>> questionCoverage;
    private List<Map<String, Object>> domainPerformance;
    private List<Map<String, Object>> recentAttempts;
    private List<Map<String, Object>> links;
    private List<Map<String, Object>> alerts;
    private MetricsDTO metrics;
    private List<Map<String, Object>> loginEntries;
    private List<Map<String, Object>> questionProblems;

    @Getter @Setter @NoArgsConstructor @AllArgsConstructor @Builder
    public static class SummaryDTO {
        private long totalUsers;
        private long activeProfiles;
        private long totalAttempts;
        private int avgScore;
        private long recommendationsIssued;
    }

    @Getter @Setter @NoArgsConstructor @AllArgsConstructor @Builder
    public static class UserRow {
        private Long id;
        private String name;
        private String email;
        private String createdAt;
        private boolean hasProfile;
        private long attempts;
        private int bestScore;
        private String latestRecommendation;
    }

    @Getter @Setter @NoArgsConstructor @AllArgsConstructor @Builder
    public static class MetricsDTO {
        private long uniqueLogins;
        private long testedUsers;
        private long totalAttempts;
        private long totalUsers;
    }
}
