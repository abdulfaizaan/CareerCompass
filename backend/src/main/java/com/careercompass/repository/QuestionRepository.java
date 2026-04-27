package com.careercompass.repository;

import com.careercompass.model.Question;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface QuestionRepository extends JpaRepository<Question, String> {
    List<Question> findByStagedFalse();
    List<Question> findByStagedTrue();
    List<Question> findByDomainInAndStagedFalse(List<String> domains);
    long countByDomain(String domain);
}
