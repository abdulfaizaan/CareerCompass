package com.careercompass.model;

import jakarta.persistence.*;
import lombok.*;
import java.time.Instant;

@Entity
@Table(name = "test_attempts")
@Getter @Setter @NoArgsConstructor @AllArgsConstructor @Builder
public class TestAttempt {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "user_id", nullable = false)
    private User user;

    /** 'test', 'weekly', 'assessment_test' */
    @Column(length = 30)
    private String type;

    private Integer correct;
    private Integer total;
    private Integer percent;

    /** JSON: {"programming":80,"math":60,...} */
    @Column(name = "domain_scores", columnDefinition = "TEXT")
    private String domainScores;

    /** JSON: {"tech":2,"logic":1,...} */
    @Column(name = "trait_correct", columnDefinition = "TEXT")
    private String traitCorrect;

    @Column(name = "week_key", length = 20)
    private String weekKey;

    @Column(name = "completed_at")
    private Instant completedAt;

    @PrePersist
    void onCreate() {
        if (completedAt == null) completedAt = Instant.now();
    }
}
