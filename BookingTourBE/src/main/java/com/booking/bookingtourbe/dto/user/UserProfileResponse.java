package com.booking.bookingtourbe.dto.user;

import com.booking.bookingtourbe.domain.enums.Gender;
import com.booking.bookingtourbe.domain.enums.UserRole;
import com.fasterxml.jackson.annotation.JsonProperty;
import io.swagger.v3.oas.annotations.media.Schema;
import java.time.LocalDate;
import java.util.UUID;
import lombok.Builder;
import lombok.Getter;

@Getter
@Builder
@Schema(name = "UserProfileResponse", description = "Thông tin hồ sơ người dùng")
public class UserProfileResponse {
	@Schema(description = "UUID người dùng", example = "aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaaaa")
	private final UUID userId;

	@Schema(description = "Tên đăng nhập", example = "khachhang01")
	private final String username;

	@Schema(description = "Email", example = "user@example.com")
	private final String email;

	@Schema(description = "Số điện thoại", example = "0901234567")
	private final String phoneNumber;

	@Schema(description = "Họ tên", example = "Nguyen Van A")
	private final String fullName;

	@Schema(description = "Giới tính", example = "MALE")
	private final Gender gender;

	@Schema(description = "Ngày sinh", example = "1995-05-20")
	private final LocalDate dateOfBirth;

	@Schema(description = "CCCD/Passport", example = "012345678901")
	private final String cccdPassport;

	@Schema(description = "Địa chỉ", example = "Q1, TP.HCM")
	private final String address;

	@Schema(description = "Ảnh đại diện", example = "https://res.cloudinary.com/.../avatar.png")
	private final String avatarUrl;

	@Schema(description = "Vai trò", example = "CUSTOMER")
	private final UserRole role;

    @Schema(description = "Trạng thái hoạt động (true: hoạt động, false: khóa)", example = "true")
    @JsonProperty("is_active")
    private final boolean isActive;
}


