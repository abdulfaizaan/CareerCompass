package com.careercompass.dto;

import lombok.*;
import java.util.List;
import java.util.Map;

@Getter @Setter @NoArgsConstructor @AllArgsConstructor @Builder
public class RecommendationResponse {
    private String id;
    private String name;
    private String description;
    private int matchPercentage;
    private String difficulty;
    private List<String> matchTraits;
    private List<String> streamFit;
    private List<String> skills;
    private List<Map<String, Object>> steps;
    private List<Map<String, Object>> resources;
    private Map<String, Object> learningHub;
}
