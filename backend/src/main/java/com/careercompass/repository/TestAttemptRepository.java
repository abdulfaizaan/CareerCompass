package com.careercompass.repository;

import com.careercompass.model.TestAttempt;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import java.util.List;

public interface TestAttemptRepository extends JpaRepository<TestAttempt, Long> {
    List<TestAttempt> findByUserIdOrderByCompletedAtDesc(Long userId);
    List<TestAttempt> findByUserIdAndWeekKey(Long userId, String weekKey);

    @Query("SELECT a FROM TestAttempt a ORDER BY a.completedAt DESC")
    List<TestAttempt> findRecentAttempts(Pageable pageable);

    long countByUserId(Long userId);

    @Query("SELECT COUNT(DISTINCT a.user.id) FROM TestAttempt a")
    long countDistinctUsers();

    @Query("SELECT COALESCE(AVG(a.percent), 0) FROM TestAttempt a")
    double averagePercent();
}
