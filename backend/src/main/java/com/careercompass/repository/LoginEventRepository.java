package com.careercompass.repository;

import com.careercompass.model.LoginEvent;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import java.util.List;

public interface LoginEventRepository extends JpaRepository<LoginEvent, Long> {

    @Query("SELECT e FROM LoginEvent e ORDER BY e.loggedAt DESC")
    List<LoginEvent> findRecent(Pageable pageable);

    @Query("SELECT COUNT(DISTINCT e.email) FROM LoginEvent e")
    long countDistinctEmails();
}
