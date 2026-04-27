package com.careercompass.service;

import com.careercompass.dto.ProfileRequest;
import com.careercompass.model.StudentProfile;
import com.careercompass.model.User;
import com.careercompass.repository.StudentProfileRepository;
import com.fasterxml.jackson.databind.ObjectMapper;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.Map;

@Service
@RequiredArgsConstructor
public class ProfileService {

    private final StudentProfileRepository profileRepository;
    private final ObjectMapper objectMapper;

    public Map<String, Object> getProfile(User user) {
        StudentProfile p = profileRepository.findByUserId(user.getId()).orElse(null);
        if (p == null) return null;

        try {
            return Map.of(
                "grade", nvl(p.getGrade()),
                "stream", nvl(p.getStream()),
                "interest", nvl(p.getInterest()),
                "mobile", nvl(p.getMobile()),
                "city", nvl(p.getCity()),
                "targetYear", nvl(p.getTargetYear()),
                "aptitudeAnswers", p.getAptitudeAnswers() != null
                        ? objectMapper.readValue(p.getAptitudeAnswers(), Object.class)
                        : new int[0],
                "name", user.getName(),
                "email", user.getEmail()
            );
        } catch (Exception e) {
            throw new RuntimeException("Failed to read profile", e);
        }
    }

    public Map<String, Object> saveProfile(User user, ProfileRequest req) {
        StudentProfile profile = profileRepository.findByUserId(user.getId())
                .orElse(StudentProfile.builder().user(user).build());

        profile.setGrade(req.getGrade());
        profile.setStream(req.getStream());
        profile.setInterest(req.getInterest());
        profile.setMobile(req.getMobile());
        profile.setCity(req.getCity());
        profile.setTargetYear(req.getTargetYear());

        try {
            if (req.getAptitudeAnswers() != null) {
                profile.setAptitudeAnswers(objectMapper.writeValueAsString(req.getAptitudeAnswers()));
            }
        } catch (Exception e) {
            throw new RuntimeException("Failed to serialize aptitude answers", e);
        }

        profileRepository.save(profile);
        return getProfile(user);
    }

    private String nvl(String s) {
        return s != null ? s : "";
    }
}
