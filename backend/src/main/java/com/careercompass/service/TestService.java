package com.careercompass.service;

import com.careercompass.dto.*;
import com.careercompass.model.Question;
import com.careercompass.model.TestAttempt;
import com.careercompass.model.User;
import com.careercompass.repository.QuestionRepository;
import com.careercompass.repository.TestAttemptRepository;
import com.fasterxml.jackson.core.type.TypeReference;
import com.fasterxml.jackson.databind.ObjectMapper;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.*;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class TestService {

    private final QuestionRepository questionRepository;
    private final TestAttemptRepository attemptRepository;
    private final ObjectMapper objectMapper;

    /** Get the test catalog (static for now, matching frontend TEST_CATALOG) */
    public List<Map<String, Object>> getCatalog() {
        return List.of(
            Map.of("id", "skill_core", "name", "Core Skills Test",
                   "description", "A short test across programming, math, communication, and business basics.",
                   "questionCount", 8, "domains", List.of("programming", "math", "communication", "business")),
            Map.of("id", "coding_tech", "name", "Coding + Tech Basics",
                   "description", "Computer knowledge check: coding fundamentals, web/HTTP, and tools (Git/APIs).",
                   "questionCount", 10, "domains", List.of("programming", "tech"))
        );
    }

    /** Generate a test by picking questions from the live bank */
    public List<QuestionDTO> generateTest(List<String> domains, int count, String seed) {
        List<Question> pool;
        if (domains != null && !domains.isEmpty()) {
            pool = questionRepository.findByDomainInAndStagedFalse(domains);
        } else {
            pool = questionRepository.findByStagedFalse();
        }

        // Deterministic shuffle using seed
        long seedHash = seed != null ? seed.hashCode() : System.currentTimeMillis();
        Collections.shuffle(pool, new Random(seedHash));

        List<Question> picked = pool.stream().limit(count).collect(Collectors.toList());

        return picked.stream().map(q -> {
            QuestionDTO dto = new QuestionDTO();
            dto.setId(q.getId());
            dto.setDomain(q.getDomain());
            dto.setTrait(q.getTrait());
            dto.setDifficulty(q.getDifficulty());
            dto.setPrompt(q.getPrompt());
            dto.setOptions(parseJsonList(q.getOptions()));
            dto.setAnswerIndex(null); // Hide answer from client
            return dto;
        }).collect(Collectors.toList());
    }

    /** Submit answers and score the attempt */
    @SuppressWarnings("null")
    public AttemptResponse submitAttempt(User user, AttemptRequest req) {
        List<String> questionIds = req.getQuestionIds();
        List<Integer> answers = req.getAnswers();

        if (questionIds.size() != answers.size()) {
            throw new RuntimeException("Question count and answer count must match.");
        }

        // Check weekly duplicate
        if ("weekly".equals(req.getType()) && req.getWeekKey() != null) {
            List<TestAttempt> existing = attemptRepository.findByUserIdAndWeekKey(user.getId(), req.getWeekKey());
            if (!existing.isEmpty()) {
                throw new RuntimeException("Weekly test already completed for this week.");
            }
        }

        Map<String, Question> questionMap = new HashMap<>();
        questionRepository.findAllById(questionIds).forEach(q -> questionMap.put(q.getId(), q));

        int total = questionIds.size();
        int correct = 0;
        Map<String, int[]> domainStats = new HashMap<>(); // domain -> [correct, total]
        Map<String, Integer> traitCorrect = new HashMap<>();

        for (int i = 0; i < total; i++) {
            Question q = questionMap.get(questionIds.get(i));
            if (q == null) continue;

            String domain = q.getDomain() != null ? q.getDomain() : "general";
            domainStats.computeIfAbsent(domain, k -> new int[2]);
            domainStats.get(domain)[1]++;

            if (answers.get(i) != null && answers.get(i).equals(q.getAnswerIndex())) {
                correct++;
                domainStats.get(domain)[0]++;
                if (q.getTrait() != null) {
                    traitCorrect.merge(q.getTrait(), 1, Integer::sum);
                }
            }
        }

        int percent = total > 0 ? Math.round((float) correct / total * 100) : 0;

        Map<String, Integer> domainScores = new HashMap<>();
        domainStats.forEach((domain, arr) -> {
            domainScores.put(domain, arr[1] > 0 ? Math.round((float) arr[0] / arr[1] * 100) : 0);
        });

        try {
            TestAttempt attempt = TestAttempt.builder()
                    .user(user)
                    .type(req.getType())
                    .correct(correct)
                    .total(total)
                    .percent(percent)
                    .domainScores(objectMapper.writeValueAsString(domainScores))
                    .traitCorrect(objectMapper.writeValueAsString(traitCorrect))
                    .weekKey(req.getWeekKey())
                    .build();
            attempt = attemptRepository.save(attempt);

            return AttemptResponse.builder()
                    .id(attempt.getId())
                    .type(attempt.getType())
                    .correct(correct)
                    .total(total)
                    .percent(percent)
                    .domainScores(domainScores)
                    .traitCorrect(traitCorrect)
                    .weekKey(attempt.getWeekKey())
                    .completedAt(attempt.getCompletedAt().toString())
                    .build();
        } catch (Exception e) {
            throw new RuntimeException("Failed to save attempt", e);
        }
    }

    /** Get user's attempt history */
    public List<AttemptResponse> getAttempts(User user) {
        return attemptRepository.findByUserIdOrderByCompletedAtDesc(user.getId())
                .stream().map(this::toResponse).collect(Collectors.toList());
    }

    /** Check if weekly test is already taken */
    public boolean isWeeklyTaken(User user, String weekKey) {
        return !attemptRepository.findByUserIdAndWeekKey(user.getId(), weekKey).isEmpty();
    }

    public AttemptResponse toResponse(TestAttempt a) {
        try {
            Map<String, Integer> ds = a.getDomainScores() != null
                    ? objectMapper.readValue(a.getDomainScores(), new TypeReference<>() {})
                    : Map.of();
            Map<String, Integer> tc = a.getTraitCorrect() != null
                    ? objectMapper.readValue(a.getTraitCorrect(), new TypeReference<>() {})
                    : Map.of();
            return AttemptResponse.builder()
                    .id(a.getId())
                    .type(a.getType())
                    .correct(a.getCorrect())
                    .total(a.getTotal())
                    .percent(a.getPercent())
                    .domainScores(ds)
                    .traitCorrect(tc)
                    .weekKey(a.getWeekKey())
                    .completedAt(a.getCompletedAt() != null ? a.getCompletedAt().toString() : null)
                    .build();
        } catch (Exception e) {
            throw new RuntimeException("Failed to deserialize attempt", e);
        }
    }

    @SuppressWarnings("unchecked")
    private List<String> parseJsonList(String json) {
        try {
            return objectMapper.readValue(json, List.class);
        } catch (Exception e) {
            return List.of();
        }
    }
}
