package com.example.Cafe_management.controllers;

import com.example.Cafe_management.dto.LoginRequest;
import com.example.Cafe_management.dto.LoginResponse;
import com.example.Cafe_management.dto.RegisterRequest;
import com.example.Cafe_management.models.User;
import com.example.Cafe_management.services.UserService;
import com.example.Cafe_management.config.JwtUtil;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/auth")
public class AuthController {

    @Autowired
    private UserService userService;
    @Autowired
    private JwtUtil jwtUtil;

    @PostMapping("/register")
    public String register(@RequestBody RegisterRequest request) {
        User user = userService.register(request);
        return "Đăng ký thành công cho " + user.getEmail();
    }


    @PostMapping("/login")
    public LoginResponse login(@RequestBody LoginRequest request) {
        User user = userService.login(request);
        String token = jwtUtil.generateToken(user);
        return new LoginResponse(token, user.getEmail(), user.getId());
    }


}
