package com.careercompass.dto;

import lombok.*;
import java.util.List;

@Getter @Setter @NoArgsConstructor @AllArgsConstructor @Builder
public class AttemptRequest {
    private String type;
    private String weekKey;
    private List<String> questionIds;
    private List<Integer> answers;
}
