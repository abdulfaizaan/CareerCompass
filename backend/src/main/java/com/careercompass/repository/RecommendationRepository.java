package com.careercompass.repository;

import com.careercompass.model.Recommendation;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface RecommendationRepository extends JpaRepository<Recommendation, Long> {
    List<Recommendation> findByUserIdOrderByRankOrderAsc(Long userId);
    void deleteByUserId(Long userId);
    long countByUserId(Long userId);

    @org.springframework.data.jpa.repository.Query("SELECT COUNT(r) FROM Recommendation r")
    long countAll();
}
