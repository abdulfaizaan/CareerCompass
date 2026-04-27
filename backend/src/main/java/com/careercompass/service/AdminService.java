package com.careercompass.service;

import com.careercompass.dto.AdminSnapshotResponse;
import com.careercompass.model.*;
import com.careercompass.repository.*;
import com.fasterxml.jackson.core.type.TypeReference;
import com.fasterxml.jackson.databind.ObjectMapper;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.PageRequest;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.*;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class AdminService {

    private final UserRepository userRepository;
    private final StudentProfileRepository profileRepository;
    private final TestAttemptRepository attemptRepository;
    private final QuestionRepository questionRepository;
    private final RecommendationRepository recommendationRepository;
    private final ResourceLinkRepository linkRepository;
    private final LoginEventRepository loginEventRepository;
    private final ObjectMapper objectMapper;

    public AdminSnapshotResponse getDashboard() {
        List<User> users = userRepository.findAll().stream()
                .filter(u -> u.getRole() == User.Role.STUDENT).collect(Collectors.toList());
        long totalUsers = users.size();
        long activeProfiles = profileRepository.countByIdIsNotNull();
        long totalAttempts = attemptRepository.count();
        int avgScore = totalAttempts > 0 ? (int) attemptRepository.averagePercent() : 0;
        long recsIssued = recommendationRepository.countAll();

        List<AdminSnapshotResponse.UserRow> userRows = users.stream().map(u -> {
            List<TestAttempt> atts = attemptRepository.findByUserIdOrderByCompletedAtDesc(u.getId());
            int best = atts.stream().mapToInt(a -> a.getPercent() != null ? a.getPercent() : 0).max().orElse(0);
            boolean hasPro = profileRepository.findByUserId(u.getId()).isPresent();
            List<Recommendation> recs = recommendationRepository.findByUserIdOrderByRankOrderAsc(u.getId());
            String latestRec = recs.isEmpty() ? "-" : recs.get(0).getCareer().getName();
            return AdminSnapshotResponse.UserRow.builder()
                    .id(u.getId()).name(u.getName()).email(u.getEmail())
                    .createdAt(u.getCreatedAt() != null ? u.getCreatedAt().toString() : null)
                    .hasProfile(hasPro).attempts(atts.size()).bestScore(best)
                    .latestRecommendation(latestRec).build();
        }).collect(Collectors.toList());

        List<TestAttempt> recentAtts = attemptRepository.findRecentAttempts(PageRequest.of(0, 15));
        List<Map<String, Object>> recentAttempts = recentAtts.stream().map(a -> {
            Map<String, Object> m = new HashMap<>();
            m.put("id", a.getId()); m.put("type", a.getType());
            m.put("correct", a.getCorrect()); m.put("total", a.getTotal());
            m.put("percent", a.getPercent()); m.put("weekKey", a.getWeekKey());
            m.put("completedAt", a.getCompletedAt() != null ? a.getCompletedAt().toString() : null);
            return m;
        }).collect(Collectors.toList());

        // Question bank and staged
        List<Question> allQ = questionRepository.findAll();
        List<Map<String, Object>> qBank = allQ.stream().filter(q -> !q.getStaged()).map(this::qMap).collect(Collectors.toList());
        List<Map<String, Object>> staged = allQ.stream().filter(Question::getStaged).map(this::qMap).collect(Collectors.toList());

        // Coverage
        Map<String, Long> domainCounts = allQ.stream().collect(Collectors.groupingBy(q -> q.getDomain() != null ? q.getDomain() : "unknown", Collectors.counting()));
        List<Map<String, Object>> coverage = domainCounts.entrySet().stream()
                .map(e -> Map.<String, Object>of("domain", e.getKey(), "questionCount", e.getValue()))
                .sorted((a,b) -> Long.compare((long)b.get("questionCount"), (long)a.get("questionCount")))
                .collect(Collectors.toList());

        // Domain performance
        List<Map<String, Object>> domainPerf = buildDomainPerformance(recentAtts);

        // Links
        List<Map<String, Object>> links = linkRepository.findAll().stream()
                .map(l -> Map.<String, Object>of("id", "link_" + l.getId(), "label", l.getLabel(), "url", l.getUrl(), "domain", l.getDomain() != null ? l.getDomain() : "general"))
                .collect(Collectors.toList());

        // Login entries
        List<LoginEvent> events = loginEventRepository.findRecent(PageRequest.of(0, 50));
        List<Map<String, Object>> loginEntries = events.stream()
                .map(e -> Map.<String, Object>of("email", e.getEmail(), "at", e.getLoggedAt() != null ? e.getLoggedAt().toEpochMilli() : 0))
                .collect(Collectors.toList());

        long uniqueLogins = loginEventRepository.countDistinctEmails();
        long testedUsers = attemptRepository.countDistinctUsers();

        // Low coverage alerts
        List<Map<String, Object>> lowCov = domainCounts.entrySet().stream()
                .filter(e -> e.getValue() < 2)
                .map(e -> Map.<String, Object>of("domain", e.getKey(), "questionCount", e.getValue()))
                .collect(Collectors.toList());

        List<Map<String, Object>> alerts = new ArrayList<>();
        if (!lowCov.isEmpty()) alerts.add(Map.of("type", "warning", "message",
                "Low question coverage in " + lowCov.stream().map(m -> (String)m.get("domain")).collect(Collectors.joining(", "))));
        if (totalUsers == 0) alerts.add(Map.of("type", "info", "message", "No registered users yet."));

        return AdminSnapshotResponse.builder()
                .source("api")
                .summary(AdminSnapshotResponse.SummaryDTO.builder()
                        .totalUsers(totalUsers).activeProfiles(activeProfiles)
                        .totalAttempts(totalAttempts).avgScore(avgScore)
                        .recommendationsIssued(recsIssued).build())
                .users(userRows).tests(List.of()).questionBank(qBank).stagedQuestions(staged)
                .questionCoverage(coverage).domainPerformance(domainPerf)
                .recentAttempts(recentAttempts).links(links).alerts(alerts)
                .metrics(AdminSnapshotResponse.MetricsDTO.builder()
                        .uniqueLogins(uniqueLogins).testedUsers(testedUsers)
                        .totalAttempts(totalAttempts).totalUsers(totalUsers).build())
                .loginEntries(loginEntries).questionProblems(lowCov).build();
    }

    @Transactional
    @SuppressWarnings("null")
    public void saveLinks(List<Map<String, String>> linksData) {
        linkRepository.deleteAll();
        for (Map<String, String> l : linksData) {
            linkRepository.save(ResourceLink.builder()
                    .label(l.get("label")).url(l.get("url"))
                    .domain(l.getOrDefault("domain", "general")).build());
        }
    }

    public void stageQuestion(Map<String, Object> data) {
        String id = data.containsKey("id") ? (String) data.get("id") : "staged_" + System.currentTimeMillis();
        Question q = Question.builder()
                .id(id).domain((String) data.get("domain")).trait((String) data.get("trait"))
                .difficulty((String) data.get("difficulty")).prompt((String) data.get("prompt"))
                .staged(true).answerIndex(data.get("answerIndex") instanceof Number ? ((Number)data.get("answerIndex")).intValue() : 0)
                .build();
        try { q.setOptions(objectMapper.writeValueAsString(data.get("options"))); }
        catch (Exception e) { q.setOptions("[]"); }
        questionRepository.save(q);
    }

    @Transactional
    public void publishStaged() {
        List<Question> staged = questionRepository.findByStagedTrue();
        staged.forEach(q -> q.setStaged(false));
        questionRepository.saveAll(staged);
    }

    private Map<String, Object> qMap(Question q) {
        Map<String, Object> m = new HashMap<>();
        m.put("id", q.getId()); m.put("domain", q.getDomain());
        m.put("trait", q.getTrait()); m.put("prompt", q.getPrompt());
        m.put("answerIndex", q.getAnswerIndex());
        try { m.put("options", objectMapper.readValue(q.getOptions(), List.class)); }
        catch (Exception e) { m.put("options", List.of()); }
        if (q.getCreatedAt() != null) m.put("stagedAt", q.getCreatedAt().toString());
        return m;
    }

    private List<Map<String, Object>> buildDomainPerformance(List<TestAttempt> attempts) {
        Map<String, long[]> totals = new HashMap<>();
        for (TestAttempt a : attempts) {
            Map<String, Integer> ds;
            try { ds = a.getDomainScores() != null ? objectMapper.readValue(a.getDomainScores(), new TypeReference<>(){}) : Map.of(); }
            catch (Exception e) { ds = Map.of(); }
            ds.forEach((domain, score) -> {
                totals.computeIfAbsent(domain, k -> new long[2]);
                totals.get(domain)[0] += score; totals.get(domain)[1]++;
            });
        }
        return totals.entrySet().stream()
                .map(e -> Map.<String, Object>of("domain", e.getKey(),
                        "avgScore", e.getValue()[1] > 0 ? Math.round((double)e.getValue()[0]/e.getValue()[1]) : 0,
                        "attempts", e.getValue()[1]))
                .sorted((a,b) -> Long.compare((long)b.get("avgScore"), (long)a.get("avgScore")))
                .collect(Collectors.toList());
    }
}
