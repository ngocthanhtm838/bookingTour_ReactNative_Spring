package com.booking.bookingtourbe.dto.auth;

import com.booking.bookingtourbe.domain.enums.Gender;
import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;
import java.time.LocalDate;
import lombok.Getter;
import lombok.Setter;

@Getter
@Setter
public class RegisterRequest {
	@NotBlank(message = "Username không được để trống")
	@Size(max = 50, message = "Username tối đa 50 ký tự")
	private String username;

	@NotBlank(message = "Email không được để trống")
	@Email(message = "Email không hợp lệ")
	@Size(max = 100, message = "Email tối đa 100 ký tự")
	private String email;

	@NotBlank(message = "Mật khẩu không được để trống")
	@Size(min = 6, max = 100, message = "Mật khẩu từ 6-100 ký tự")
	private String password;

	// Tùy chọn, được phép null
	@Size(max = 15, message = "Số điện thoại tối đa 15 ký tự")
	private String phoneNumber;

	@Size(max = 100, message = "Họ tên tối đa 100 ký tự")
	private String fullName;

	private Gender gender; // optional

	private LocalDate dateOfBirth; // optional

	@Size(max = 12, message = "CCCD/Passport tối đa 12 ký tự")
	private String cccdPassport; // optional

	@Size(max = 200, message = "Địa chỉ tối đa 200 ký tự")
	private String address; // optional

	@Size(max = 255, message = "Avatar URL tối đa 255 ký tự")
	private String avatarUrl; // optional
}


