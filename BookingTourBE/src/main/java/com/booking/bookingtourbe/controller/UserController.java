package com.booking.bookingtourbe.controller;

import com.booking.bookingtourbe.common.ApiResponse;
import com.booking.bookingtourbe.dto.user.ChangePasswordRequest;
import com.booking.bookingtourbe.dto.user.UpdateProfileRequest;
import com.booking.bookingtourbe.dto.user.UserProfileResponse;
import com.booking.bookingtourbe.service.user.UserService;
import com.booking.bookingtourbe.util.SecurityUtils;
import jakarta.validation.Valid;
import org.springframework.web.bind.annotation.RequestPart;
import org.springframework.web.multipart.MultipartFile;
import java.util.UUID;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PatchMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;
import com.fasterxml.jackson.databind.ObjectMapper;
import io.swagger.v3.oas.annotations.Operation;
import java.io.IOException;

@RestController
@RequestMapping("/users")
public class UserController {

    private final UserService userService;
    private final ObjectMapper objectMapper;

    public UserController(UserService userService, ObjectMapper objectMapper) {
        this.userService = userService;
        this.objectMapper = objectMapper;
	}

    @Operation(summary = "Thông tin tài khoản của tôi")
    @GetMapping("/me")
	public ResponseEntity<ApiResponse<UserProfileResponse>> getMe() {
		UUID userId = SecurityUtils.getCurrentUserId();
		return ResponseEntity.ok(ApiResponse.ok(userService.getProfile(userId)));
	}

    @Operation(summary = "Cập nhật hồ sơ + upload avatar (multipart)")
    @PatchMapping(value = "/me", consumes = {"multipart/form-data"})
    public ResponseEntity<ApiResponse<UserProfileResponse>> updateMe(
            @RequestPart(value = "profile", required = false) String profile,
            @RequestPart(value = "avatar", required = false) MultipartFile avatar
    ) throws IOException {
        UUID userId = SecurityUtils.getCurrentUserId();
        UpdateProfileRequest request = new UpdateProfileRequest();
        if (profile != null) {
            String trimmed = profile.trim();
            if (!trimmed.isBlank() && (trimmed.startsWith("{") || trimmed.startsWith("["))) {
                request = objectMapper.readValue(trimmed, UpdateProfileRequest.class);
            }
        }
        return ResponseEntity.ok(ApiResponse.ok(userService.updateProfileWithAvatar(userId, request, avatar), "Cập nhật hồ sơ thành công"));
    }

    @Operation(summary = "Đổi mật khẩu")
    @PostMapping("/change-password")
	public ResponseEntity<ApiResponse<Void>> changePassword(@Valid @RequestBody ChangePasswordRequest request) {
		UUID userId = SecurityUtils.getCurrentUserId();
		userService.changePassword(userId, request);
		return ResponseEntity.ok(ApiResponse.ok(null, "Đổi mật khẩu thành công"));
	}
}


