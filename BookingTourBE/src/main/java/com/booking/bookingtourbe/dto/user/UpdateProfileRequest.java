package com.booking.bookingtourbe.dto.user;

import com.booking.bookingtourbe.domain.enums.Gender;
import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.Size;
import java.time.LocalDate;
import lombok.Getter;
import lombok.Setter;

@Getter
@Setter
public class UpdateProfileRequest {
	@Email(message = "Email không hợp lệ")
	@Size(max = 100, message = "Email tối đa 100 ký tự")
	private String email;

	@Size(max = 15, message = "Số điện thoại tối đa 15 ký tự")
	private String phoneNumber;

	@Size(max = 100, message = "Họ tên tối đa 100 ký tự")
	private String fullName;

	private Gender gender;
	private LocalDate dateOfBirth;

	@Size(max = 12, message = "CCCD/Passport tối đa 12 ký tự")
	private String cccdPassport;

	@Size(max = 200, message = "Địa chỉ tối đa 200 ký tự")
	private String address;

	@Size(max = 255, message = "Avatar URL tối đa 255 ký tự")
	private String avatarUrl;
}


