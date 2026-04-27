package com.careercompass.model;

import jakarta.persistence.*;
import lombok.*;
import java.time.Instant;

@Entity
@Table(name = "questions")
@Getter @Setter @NoArgsConstructor @AllArgsConstructor @Builder
public class Question {

    @Id
    @Column(length = 50)
    private String id;

    @Column(nullable = false, length = 30)
    private String domain;

    @Column(length = 30)
    private String trait;

    @Column(length = 20)
    private String difficulty;

    @Column(nullable = false, columnDefinition = "TEXT")
    private String prompt;

    /** JSON array of 4 option strings */
    @Column(nullable = false, columnDefinition = "TEXT")
    private String options;

    @Column(name = "answer_index", nullable = false)
    private Integer answerIndex;

    /** true = pending review, false = published to live bank */
    @Column(nullable = false)
    private Boolean staged;

    @Column(name = "created_at", updatable = false)
    private Instant createdAt;

    @PrePersist
    void onCreate() {
        if (createdAt == null) createdAt = Instant.now();
        if (staged == null) staged = false;
    }
}
