package com.jagograhak.cms.service;

import com.jagograhak.cms.dto.JwtResponse;
import com.jagograhak.cms.dto.LoginRequest;
import com.jagograhak.cms.dto.RegisterRequest;

public interface AuthService {
    JwtResponse register(RegisterRequest request);

    JwtResponse login(LoginRequest request);

    JwtResponse refresh(String refreshToken);
    
    void forgotPassword(String identifier);
    
    void resetPassword(String token, String newPassword);
}


