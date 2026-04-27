package com.careercompass.service;

import com.careercompass.dto.RecommendationResponse;
import com.careercompass.model.*;
import com.careercompass.repository.*;
import com.fasterxml.jackson.core.type.TypeReference;
import com.fasterxml.jackson.databind.ObjectMapper;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.*;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class RecommendationService {

    private final CareerRepository careerRepository;
    private final RecommendationRepository recommendationRepository;
    private final StudentProfileRepository profileRepository;
    private final TestAttemptRepository attemptRepository;
    private final ObjectMapper objectMapper;

    private static final String[][] APT_CATS = {
        {"q1","logic"},{"q2","team"},{"q3","creative"},
        {"q4","analytical"},{"q5","helping"},{"q6","business"}
    };

    @Transactional
    @SuppressWarnings("null")
    public List<RecommendationResponse> compute(User user) {
        StudentProfile profile = profileRepository.findByUserId(user.getId())
                .orElseThrow(() -> new RuntimeException("Complete your profile first."));

        String interest = profile.getInterest();
        String stream = normStream(profile.getStream());
        Map<String, Double> aptScores = buildAptScores(profile);
        Map<String, Double> traitSigs = buildTraitSigs(user.getId());

        List<Career> careers = careerRepository.findAll();
        List<Object[]> scored = new ArrayList<>();

        for (Career c : careers) {
            List<String> mt = pList(c.getMatchTraits());
            List<String> sf = pList(c.getStreamFit());
            double iHit = mt.contains(interest) ? 1 : 0;
            double sHit = "undecided".equals(stream) ? 0 : (sf.contains(stream) ? 1 : 0);

            double aptAvg = mt.stream().mapToDouble(t -> normApt(aptScores.getOrDefault(t, 0.0))).average().orElse(0);
            double sigAvg = mt.stream().mapToDouble(t -> Math.max(0, Math.min(1, traitSigs.getOrDefault(t, 0.0)))).average().orElse(0);
            double ta = 0.65 * aptAvg + 0.35 * sigAvg;
            int pct = (int) Math.max(20, Math.min(98, Math.round((0.33*iHit + 0.22*sHit + 0.45*ta) * 100)));
            scored.add(new Object[]{c, pct});
        }

        scored.sort((a, b) -> (int)b[1] - (int)a[1]);
        recommendationRepository.deleteByUserId(user.getId());

        List<RecommendationResponse> res = new ArrayList<>();
        for (int i = 0; i < Math.min(3, scored.size()); i++) {
            Career c = (Career) scored.get(i)[0];
            int pct = (int) scored.get(i)[1];
            recommendationRepository.save(Recommendation.builder()
                    .user(user).career(c).matchPercentage(pct).rankOrder(i+1).build());
            res.add(toResp(c, pct));
        }
        return res;
    }

    public List<RecommendationResponse> getRecommendations(User user) {
        return recommendationRepository.findByUserIdOrderByRankOrderAsc(user.getId())
                .stream().map(r -> toResp(r.getCareer(), r.getMatchPercentage()))
                .collect(Collectors.toList());
    }

    private Map<String, Double> buildAptScores(StudentProfile p) {
        Map<String, List<Double>> s = new HashMap<>();
        List<Integer> ans;
        try { ans = p.getAptitudeAnswers() != null ? objectMapper.readValue(p.getAptitudeAnswers(), new TypeReference<>(){}) : List.of(); }
        catch (Exception e) { ans = List.of(); }
        for (int i = 0; i < APT_CATS.length && i < ans.size(); i++)
            s.computeIfAbsent(APT_CATS[i][1], k -> new ArrayList<>()).add((double) ans.get(i));
        Map<String, Double> r = new HashMap<>();
        s.forEach((k, v) -> r.put(k, v.stream().mapToDouble(d->d).average().orElse(0)));
        return r;
    }

    @SuppressWarnings("null")
    private Map<String, Double> buildTraitSigs(Long uid) {
        List<TestAttempt> all = attemptRepository.findByUserIdOrderByCompletedAtDesc(uid);
        if (all.isEmpty()) return Map.of();
        int n = Math.min(8, all.size());
        List<TestAttempt> recent = new ArrayList<>(all.subList(0, n));
        Collections.reverse(recent);
        Map<String, Double> bt = new HashMap<>();
        double wSum = 0;
        for (int i = 0; i < n; i++) {
            double w = (double)(i+1)/n; wSum += w;
            TestAttempt a = recent.get(i);
            int den = a.getTotal() != null && a.getTotal() > 0 ? a.getTotal() : 1;
            Map<String, Integer> tc;
            try { tc = a.getTraitCorrect() != null ? objectMapper.readValue(a.getTraitCorrect(), new TypeReference<>(){}) : Map.of(); }
            catch (Exception e) { tc = Map.of(); }
            for (var e : tc.entrySet()) bt.merge(e.getKey(), Math.max(0, Math.min(1, (double)e.getValue()/den)) * w, Double::sum);
        }
        double fn = wSum > 0 ? wSum : 1;
        bt.replaceAll((k,v) -> v/fn);
        return bt;
    }

    private String normStream(String v) {
        if (v == null || v.isBlank()) return "undecided";
        String s = v.trim().toLowerCase();
        if (Set.of("science","commerce","arts","undecided").contains(s)) return s;
        if (s.startsWith("grad_cs") || s.startsWith("grad_life")) return "science";
        if (s.startsWith("grad_bcom")) return "commerce";
        return s.startsWith("grad_ba") || s.startsWith("grad_law") ? "arts" : "undecided";
    }

    private double normApt(double v) { return Math.max(0, Math.min(1, (v-1)/4.0)); }

    @SuppressWarnings("unchecked")
    private List<String> pList(String j) { try { return objectMapper.readValue(j, List.class); } catch (Exception e) { return List.of(); } }

    private RecommendationResponse toResp(Career c, int pct) {
        try {
            return RecommendationResponse.builder().id(c.getId()).name(c.getName())
                .description(c.getDescription()).matchPercentage(pct).difficulty(c.getDifficulty())
                .matchTraits(pList(c.getMatchTraits())).streamFit(pList(c.getStreamFit()))
                .skills(pList(c.getSkills()))
                .steps(c.getSteps() != null ? objectMapper.readValue(c.getSteps(), new TypeReference<>(){}) : List.of())
                .resources(c.getResources() != null ? objectMapper.readValue(c.getResources(), new TypeReference<>(){}) : List.of())
                .learningHub(c.getLearningHub() != null ? objectMapper.readValue(c.getLearningHub(), new TypeReference<>(){}) : Map.of())
                .build();
        } catch (Exception e) { throw new RuntimeException(e); }
    }
}
