package com.careercompass.dto;

import lombok.*;
import java.util.List;

@Getter @Setter @NoArgsConstructor @AllArgsConstructor
public class QuestionDTO {
    private String id;
    private String domain;
    private String trait;
    private String difficulty;
    private String prompt;
    private List<String> options;
    private Integer answerIndex; // null when sent to student during test
}
