package com.booking.bookingtourbe.dto.admin;

import com.booking.bookingtourbe.domain.enums.Gender;
import io.swagger.v3.oas.annotations.media.Schema;
import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;
import java.time.LocalDate;

import org.hibernate.type.TrueFalseConverter;

import lombok.AccessLevel;
import lombok.Getter;
import lombok.Setter;
import lombok.experimental.FieldDefaults;

@Getter
@Setter
@Schema(name = "AdminCreateProviderRequest", description = "Tạo tài khoản Provider (Admin)")
@FieldDefaults(level = AccessLevel.PRIVATE)
public class AdminCreateProviderRequest {

    @NotBlank(message = "Username không được để trống")
    @Size(max = 50)
    String username;

    @NotBlank(message = "Email không được để trống")
    @Email
    @Size(max = 100)
    String email;

    @NotBlank(message = "Mật khẩu không được để trống")
    @Size(min = 6, max = 100)
    String password;

    @Size(max = 15)
    String phoneNumber;

    @Size(max = 100)
    String fullName;

    Gender gender;

    LocalDate dateOfBirth;

    @Size(max = 12)
    String cccdPassport;

    @Size(max = 200)
    String address;
}
