package com.careercompass.model;

import jakarta.persistence.*;
import lombok.*;
import java.time.Instant;

@Entity
@Table(name = "login_events")
@Getter @Setter @NoArgsConstructor @AllArgsConstructor @Builder
public class LoginEvent {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false)
    private String email;

    @Column(name = "logged_at")
    private Instant loggedAt;

    @PrePersist
    void onCreate() {
        if (loggedAt == null) loggedAt = Instant.now();
    }
}
