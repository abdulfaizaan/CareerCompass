package com.careercompass.dto;

import lombok.*;
import java.util.Map;

@Getter @Setter @NoArgsConstructor @AllArgsConstructor @Builder
public class AttemptResponse {
    private Long id;
    private String type;
    private int correct;
    private int total;
    private int percent;
    private Map<String, Integer> domainScores;
    private Map<String, Integer> traitCorrect;
    private String weekKey;
    private String completedAt;
}
