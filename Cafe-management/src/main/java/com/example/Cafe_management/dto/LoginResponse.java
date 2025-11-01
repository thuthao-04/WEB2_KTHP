package com.example.Cafe_management.dto;

public class LoginResponse {
    private String token;
    private String email;
    private Long id;


    public LoginResponse(String token, String email, Long id) {
        this.token = token;
        this.email = email;
        this.id = id;
    }

    public Long getId() {
        return id;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public void setToken(String token) {
        this.token = token;
    }

    public void setEmail(String email) {
        this.email = email;
    }

    public String getToken() {
        return token;
    }

    public String getEmail() {
        return email;
    }
}
