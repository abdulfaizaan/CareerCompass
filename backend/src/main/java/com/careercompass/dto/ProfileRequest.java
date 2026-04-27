package com.careercompass.dto;

import lombok.*;
import java.util.List;

@Getter @Setter @NoArgsConstructor @AllArgsConstructor
public class ProfileRequest {
    private String grade;
    private String stream;
    private String interest;
    private String mobile;
    private String city;
    private String targetYear;
    private List<Integer> aptitudeAnswers;
}
