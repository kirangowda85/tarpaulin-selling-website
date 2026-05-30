package com.shieldtarp.dto;

public record AdminLoginResponse(
        Long id,
        String name,
        String email,
        String role
) {}
