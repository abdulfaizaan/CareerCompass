package com.careercompass.model;

import jakarta.persistence.*;
import lombok.*;
import java.time.Instant;

@Entity
@Table(name = "student_profiles")
@Getter @Setter @NoArgsConstructor @AllArgsConstructor @Builder
public class StudentProfile {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @OneToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "user_id", nullable = false, unique = true)
    private User user;

    @Column(length = 10)
    private String grade;

    @Column(length = 30)
    private String stream;

    @Column(length = 30)
    private String interest;

    @Column(length = 20)
    private String mobile;

    @Column(length = 100)
    private String city;

    @Column(name = "target_year", length = 10)
    private String targetYear;

    /** JSON array of aptitude answers (1-5 ratings) */
    @Column(name = "aptitude_answers", columnDefinition = "TEXT")
    private String aptitudeAnswers;

    @Column(name = "updated_at")
    private Instant updatedAt;

    @PrePersist
    @PreUpdate
    void onUpdate() {
        updatedAt = Instant.now();
    }
}
