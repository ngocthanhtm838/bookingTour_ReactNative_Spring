package com.booking.bookingtourbe.controller;

import com.booking.bookingtourbe.common.ApiResponse;
import com.booking.bookingtourbe.dto.auth.AuthResponse;
import com.booking.bookingtourbe.dto.auth.LoginRequest;
import com.booking.bookingtourbe.dto.auth.ForgotPasswordRequest;
import com.booking.bookingtourbe.dto.auth.ResetPasswordRequest;
import com.booking.bookingtourbe.dto.auth.RegisterRequest;
import com.booking.bookingtourbe.service.auth.AuthService;
import jakarta.validation.Valid;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;
import com.booking.bookingtourbe.service.auth.ForgotPasswordService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.media.Content;
import io.swagger.v3.oas.annotations.media.ExampleObject;
import io.swagger.v3.oas.annotations.responses.ApiResponses;

@RestController
@RequestMapping("/auth")
public class AuthController {

    private final AuthService authService;
    private final ForgotPasswordService forgotPasswordService;

    public AuthController(AuthService authService, ForgotPasswordService forgotPasswordService) {
        this.authService = authService;
        this.forgotPasswordService = forgotPasswordService;
	}

    @Operation(
        summary = "Đăng ký tài khoản",
        description = "Tạo tài khoản mới với role CUSTOMER",
        requestBody = @io.swagger.v3.oas.annotations.parameters.RequestBody(
            required = true,
            content = @Content(
                mediaType = "application/json",
                examples = {
                    @ExampleObject(
                        name = "RegisterSample",
                        value = "{\n  \"username\": \"khachhang01\",\n  \"email\": \"user@example.com\",\n  \"password\": \"P@ssw0rd!\",\n  \"phoneNumber\": \"0901234567\",\n  \"fullName\": \"Nguyen Van A\"\n}"
                    )
                }
            )
        )
    )
    @ApiResponses({
        @io.swagger.v3.oas.annotations.responses.ApiResponse(responseCode = "200", description = "Đăng ký thành công")
    })
    @PostMapping("/register")
	public ResponseEntity<ApiResponse<AuthResponse>> register(@Valid @RequestBody RegisterRequest request) {
		AuthResponse res = authService.register(request);
		return ResponseEntity.ok(ApiResponse.ok(res, "Đăng ký thành công"));
	}

    @Operation(
        summary = "Đăng nhập",
        description = "Đăng nhập với username/password và nhận JWT",
        requestBody = @io.swagger.v3.oas.annotations.parameters.RequestBody(
            required = true,
            content = @Content(
                mediaType = "application/json",
                examples = {
                    @ExampleObject(
                        name = "LoginSample",
                        value = "{\n  \"username\": \"khachhang01\",\n  \"password\": \"P@ssw0rd!\"\n}"
                    )
                }
            )
        )
    )
    @ApiResponses({
        @io.swagger.v3.oas.annotations.responses.ApiResponse(responseCode = "200", description = "Đăng nhập thành công")
    })
    @PostMapping("/login")
	public ResponseEntity<ApiResponse<AuthResponse>> login(@Valid @RequestBody LoginRequest request) {
		AuthResponse res = authService.login(request);
		return ResponseEntity.ok(ApiResponse.ok(res, "Đăng nhập thành công"));
	}

    @Operation(
        summary = "Yêu cầu OTP đặt lại mật khẩu",
        requestBody = @io.swagger.v3.oas.annotations.parameters.RequestBody(
            required = true,
            content = @Content(
                mediaType = "application/json",
                examples = {
                    @ExampleObject(
                        name = "ForgotPasswordRequestSample",
                        value = "{\n  \"email\": \"user@example.com\"\n}"
                    )
                }
            )
        )
    )
    @PostMapping("/forgot-password/request")
    public ResponseEntity<ApiResponse<Void>> forgotPassword(@Valid @RequestBody ForgotPasswordRequest request) {
        forgotPasswordService.requestOtp(request);
        return ResponseEntity.ok(ApiResponse.ok(null, "Đã gửi OTP tới email của bạn"));
    }

    @Operation(
        summary = "Đặt lại mật khẩu qua OTP",
        requestBody = @io.swagger.v3.oas.annotations.parameters.RequestBody(
            required = true,
            content = @Content(
                mediaType = "application/json",
                examples = {
                    @ExampleObject(
                        name = "ResetPasswordRequestSample",
                        value = "{\n  \"email\": \"user@example.com\",\n  \"otp\": \"123456\",\n  \"newPassword\": \"NewP@ss123\"\n}"
                    )
                }
            )
        )
    )
    @PostMapping("/forgot-password/reset")
    public ResponseEntity<ApiResponse<Void>> resetPassword(@Valid @RequestBody ResetPasswordRequest request) {
        forgotPasswordService.resetPassword(request);
        return ResponseEntity.ok(ApiResponse.ok(null, "Đặt lại mật khẩu thành công"));
    }
}


