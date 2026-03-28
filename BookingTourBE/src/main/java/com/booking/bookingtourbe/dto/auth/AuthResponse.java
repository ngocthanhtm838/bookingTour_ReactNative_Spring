package com.booking.bookingtourbe.dto.auth;

import com.booking.bookingtourbe.domain.enums.UserRole;
import io.swagger.v3.oas.annotations.media.Schema;
import java.time.Instant;
import java.util.UUID;
import lombok.Builder;
import lombok.Getter;

@Getter
@Builder
@Schema(name = "AuthResponse", description = "Thông tin JWT sau khi đăng nhập/đăng ký")
public class AuthResponse {
	@Schema(description = "JWT", example = "eyJhbGciOiJIUzI1NiJ9.eyJzdWIiOiIuLi4ifQ.signature")
	private final String accessToken;

	@Schema(description = "Loại token", example = "Bearer")
	private final String tokenType;

	@Schema(description = "Thời gian sống (giây)", example = "3600")
	private final long expiresIn;

	@Schema(description = "UUID người dùng", example = "aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaaaa")
	private final UUID userId;

	@Schema(description = "Tên đăng nhập", example = "khachhang01")
	private final String username;

	@Schema(description = "Email", example = "user@example.com")
	private final String email;

	@Schema(description = "Thời điểm phát hành", example = "2025-10-17T08:00:00Z")
	private final Instant issuedAt;

	@Schema(description = "Vai trò người dùng", example = "PROVIDER")
	private final UserRole role;
}


