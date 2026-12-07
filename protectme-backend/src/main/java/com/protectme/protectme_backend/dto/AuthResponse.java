package com.protectme.protectme_backend.dto;

public record AuthResponse(String token, String name, String email) {
}