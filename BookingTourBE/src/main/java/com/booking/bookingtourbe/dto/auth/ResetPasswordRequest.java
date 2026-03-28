package com.booking.bookingtourbe.dto.auth;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;
import lombok.Getter;
import lombok.Setter;

@Getter
@Setter
public class ResetPasswordRequest {
	@NotBlank(message = "Email không được để trống")
	private String email;

	@NotBlank(message = "OTP không được để trống")
	@Size(min = 6, max = 6, message = "OTP gồm 6 chữ số")
	private String otp;

	@NotBlank(message = "Mật khẩu mới không được để trống")
	@Size(min = 6, max = 100, message = "Mật khẩu từ 6-100 ký tự")
	private String newPassword;
}


