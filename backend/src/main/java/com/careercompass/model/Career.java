package com.careercompass.model;

import jakarta.persistence.*;
import lombok.*;

@Entity
@Table(name = "careers")
@Getter @Setter @NoArgsConstructor @AllArgsConstructor @Builder
public class Career {

    @Id
    @Column(length = 50)
    private String id;

    @Column(nullable = false, length = 100)
    private String name;

    @Column(columnDefinition = "TEXT")
    private String description;

    @Column(length = 50)
    private String difficulty;

    /** JSON array: ["tech","logic","creative"] */
    @Column(name = "match_traits", columnDefinition = "TEXT")
    private String matchTraits;

    /** JSON array: ["science","commerce"] */
    @Column(name = "stream_fit", columnDefinition = "TEXT")
    private String streamFit;

    /** JSON array of skills */
    @Column(columnDefinition = "TEXT")
    private String skills;

    /** JSON array of roadmap steps */
    @Column(columnDefinition = "TEXT")
    private String steps;

    /** JSON array of learning resources */
    @Column(columnDefinition = "TEXT")
    private String resources;

    /** JSON object: learning hub data */
    @Column(name = "learning_hub", columnDefinition = "TEXT")
    private String learningHub;

    /** JSON object: adaptive tracks (foundation/intermediate/advanced) */
    @Column(name = "adaptive_tracks", columnDefinition = "TEXT")
    private String adaptiveTracks;
}
