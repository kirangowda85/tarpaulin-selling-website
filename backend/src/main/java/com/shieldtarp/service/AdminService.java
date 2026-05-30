package com.shieldtarp.service;

import com.shieldtarp.dto.AdminLoginRequest;
import com.shieldtarp.dto.AdminLoginResponse;
import com.shieldtarp.entity.Admin;
import com.shieldtarp.repository.AdminRepository;
import java.nio.charset.StandardCharsets;
import java.security.MessageDigest;
import java.security.NoSuchAlgorithmException;
import java.util.HexFormat;
import java.util.Optional;
import org.springframework.stereotype.Service;

@Service
public class AdminService {
    private final AdminRepository adminRepository;

    public AdminService(AdminRepository adminRepository) {
        this.adminRepository = adminRepository;
    }

    public Optional<AdminLoginResponse> login(AdminLoginRequest request) {
        String normalizedEmail = request.email().trim().toLowerCase();
        String passwordHash = hashPassword(request.password());

        return adminRepository.findByEmail(normalizedEmail)
                .filter(admin -> admin.getPasswordHash().equals(passwordHash))
                .map(this::toResponse);
    }

    public static String hashPassword(String password) {
        try {
            MessageDigest digest = MessageDigest.getInstance("SHA-256");
            byte[] hash = digest.digest(password.getBytes(StandardCharsets.UTF_8));
            return HexFormat.of().formatHex(hash);
        } catch (NoSuchAlgorithmException exception) {
            throw new IllegalStateException("SHA-256 is not available", exception);
        }
    }

    private AdminLoginResponse toResponse(Admin admin) {
        return new AdminLoginResponse(admin.getId(), admin.getName(), admin.getEmail(), admin.getRole());
    }
}
