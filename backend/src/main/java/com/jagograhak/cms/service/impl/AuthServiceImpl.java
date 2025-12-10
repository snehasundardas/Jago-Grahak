package com.jagograhak.cms.service.impl;

import com.jagograhak.cms.dto.JwtResponse;
import com.jagograhak.cms.dto.LoginRequest;
import com.jagograhak.cms.dto.RegisterRequest;
import com.jagograhak.cms.entity.AppUser;
import com.jagograhak.cms.entity.Role;
import com.jagograhak.cms.repository.UserRepository;
import com.jagograhak.cms.security.JwtTokenProvider;
import com.jagograhak.cms.service.AuthService;
import java.util.Set;
import java.util.stream.Collectors;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.GrantedAuthority;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

@Service
public class AuthServiceImpl implements AuthService {

    private final UserRepository userRepository;
    private final PasswordEncoder passwordEncoder;
    private final AuthenticationManager authenticationManager;
    private final JwtTokenProvider tokenProvider;

    public AuthServiceImpl(UserRepository userRepository, PasswordEncoder passwordEncoder,
            AuthenticationManager authenticationManager, JwtTokenProvider tokenProvider) {
        this.userRepository = userRepository;
        this.passwordEncoder = passwordEncoder;
        this.authenticationManager = authenticationManager;
        this.tokenProvider = tokenProvider;
    }

    @Override
    public JwtResponse register(RegisterRequest request) {
        AppUser user = new AppUser();
        user.setUsername(request.getUsername());
        user.setEmail(request.getEmail());
        user.setPassword(passwordEncoder.encode(request.getPassword()));
        user.setRoles(Set.of(Role.USER));
        userRepository.save(user);
        String token = tokenProvider.generateToken(user.getUsername(), Set.of(Role.USER.name()));
        String refresh = tokenProvider.generateRefreshToken(user.getUsername(), Set.of(Role.USER.name()));
        return new JwtResponse(token, refresh, Role.USER.name());
    }

    @Override
    public JwtResponse login(LoginRequest request) {
        Authentication authentication = authenticationManager.authenticate(
                new UsernamePasswordAuthenticationToken(request.getUsername(), request.getPassword()));
        String role = authentication.getAuthorities().stream().map(GrantedAuthority::getAuthority).findFirst().orElse("USER");
        Set<String> roles = authentication.getAuthorities().stream().map(GrantedAuthority::getAuthority).collect(Collectors.toSet());
        String token = tokenProvider.generateToken(request.getUsername(), roles);
        String refresh = tokenProvider.generateRefreshToken(request.getUsername(), roles);
        return new JwtResponse(token, refresh, role);
    }

    @Override
    public JwtResponse refresh(String refreshToken) {
        if (!tokenProvider.validate(refreshToken)) {
            throw new RuntimeException("Invalid refresh token");
        }
        String username = tokenProvider.getUsername(refreshToken);
        Set<String> roles = tokenProvider.getRoles(refreshToken);
        return new JwtResponse(
                tokenProvider.generateToken(username, roles),
                tokenProvider.generateRefreshToken(username, roles),
                roles.stream().findFirst().orElse("USER"));
    }
}

