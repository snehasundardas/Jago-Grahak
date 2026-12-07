package com.jagograhak.cms.service.impl;

import com.jagograhak.cms.dto.JwtResponse;
import com.jagograhak.cms.dto.LoginRequest;
import com.jagograhak.cms.dto.RegisterRequest;
import com.jagograhak.cms.entity.AppUser;
import com.jagograhak.cms.entity.PasswordResetToken;
import com.jagograhak.cms.entity.Role;
import com.jagograhak.cms.repository.PasswordResetTokenRepository;
import com.jagograhak.cms.repository.UserRepository;
import com.jagograhak.cms.security.JwtTokenProvider;
import com.jagograhak.cms.service.AuthService;
import org.springframework.mail.SimpleMailMessage;
import org.springframework.mail.javamail.JavaMailSender;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.GrantedAuthority;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

import java.time.Instant;
import java.time.temporal.ChronoUnit;
import java.util.Optional;
import java.util.Set;
import java.util.UUID;
import java.util.stream.Collectors;

@Service
public class AuthServiceImpl implements AuthService {

    private final UserRepository userRepository;
    private final PasswordEncoder passwordEncoder;
    private final AuthenticationManager authenticationManager;
    private final JwtTokenProvider tokenProvider;
    private final PasswordResetTokenRepository passwordResetTokenRepository;
    private final JavaMailSender mailSender;

    public AuthServiceImpl(UserRepository userRepository, PasswordEncoder passwordEncoder,
                           AuthenticationManager authenticationManager, JwtTokenProvider tokenProvider,
                           PasswordResetTokenRepository passwordResetTokenRepository, JavaMailSender mailSender) {
        this.userRepository = userRepository;
        this.passwordEncoder = passwordEncoder;
        this.authenticationManager = authenticationManager;
        this.tokenProvider = tokenProvider;
        this.passwordResetTokenRepository = passwordResetTokenRepository;
        this.mailSender = mailSender;
    }

    @Override
    public JwtResponse register(RegisterRequest request) {
        AppUser user = new AppUser();
        user.setUsername(request.getUsername());
        user.setEmail(request.getEmail());
        user.setPassword(passwordEncoder.encode(request.getPassword()));

        // Determine the role, default to CUSTOMER
        Role userRole;
        try {
            userRole = request.getRole() != null
                    ? Role.valueOf(request.getRole().toUpperCase())
                    : Role.CUSTOMER;
        } catch (IllegalArgumentException e) {
            userRole = Role.CUSTOMER;
        }

        user.setRoles(Set.of(userRole));
        userRepository.save(user);

        String token = tokenProvider.generateToken(user.getUsername(), Set.of(userRole.name()));
        String refresh = tokenProvider.generateRefreshToken(user.getUsername(), Set.of(userRole.name()));
        return new JwtResponse(token, refresh, userRole.name());
    }

    @Override
    public JwtResponse login(LoginRequest request) {
        Authentication authentication = authenticationManager.authenticate(
                new UsernamePasswordAuthenticationToken(request.getUsername(), request.getPassword()));
        String role = authentication.getAuthorities().stream().map(GrantedAuthority::getAuthority).findFirst().orElse("CUSTOMER");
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
                roles.stream().findFirst().orElse("CUSTOMER"));
    }

    @Override
    public void forgotPassword(String identifier) {
        Optional<AppUser> userOpt = userRepository.findByUsername(identifier);
        if (userOpt.isEmpty()) {
            userOpt = userRepository.findByEmail(identifier);
        }

        if (userOpt.isPresent()) {
            AppUser user = userOpt.get();
            String token = UUID.randomUUID().toString();
            Instant expiryDate = Instant.now().plus(1, ChronoUnit.HOURS);

            PasswordResetToken resetToken = new PasswordResetToken(token, user, expiryDate);
            passwordResetTokenRepository.save(resetToken);

            // Send email
            SimpleMailMessage message = new SimpleMailMessage();
            message.setTo(user.getEmail());
            message.setSubject("Password Reset Request");
            message.setText("To reset your password, use this token (valid for 1 hour):\n\n" + token);
            mailSender.send(message);
        }
    }

    @Override
    public void resetPassword(String token, String newPassword) {
        Optional<PasswordResetToken> resetTokenOpt = passwordResetTokenRepository.findByToken(token);
        if (resetTokenOpt.isPresent()) {
            PasswordResetToken resetToken = resetTokenOpt.get();
            if (resetToken.getExpiryDate().isAfter(Instant.now())) {
                AppUser user = resetToken.getUser();
                user.setPassword(passwordEncoder.encode(newPassword));
                userRepository.save(user);
                passwordResetTokenRepository.delete(resetToken);
            } else {
                throw new RuntimeException("Expired token");
            }
        } else {
            throw new RuntimeException("Invalid token");
        }
    }
}
