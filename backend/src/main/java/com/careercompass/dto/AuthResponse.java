package com.careercompass.dto;

import lombok.*;

@Getter @Setter @NoArgsConstructor @AllArgsConstructor @Builder
public class AuthResponse {
    private String token;
    private UserDTO user;

    @Getter @Setter @NoArgsConstructor @AllArgsConstructor @Builder
    public static class UserDTO {
        private Long id;
        private String name;
        private String email;
        private String role;
    }
}
