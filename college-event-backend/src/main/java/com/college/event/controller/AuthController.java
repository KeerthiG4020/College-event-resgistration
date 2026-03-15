package com.college.event.controller;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;
import com.college.event.entity.User;
import com.college.event.service.UserService;

@RestController
@RequestMapping("/api/auth")
@CrossOrigin(origins = "http://localhost:5173") // Vite Port
public class AuthController {

    @Autowired
    private UserService userService;

    @PostMapping("/signup")
    public String signup(@RequestBody User user) {
        userService.registerUser(user);
        return "User Registered Successfully";
    }

    @PostMapping("/login")
    public String login(@RequestBody User loginData) {
        boolean isAuthenticated = userService.loginUser(loginData.getEmail(), loginData.getPassword());
        return isAuthenticated ? "Login Success" : "Invalid Credentials";
    }
}