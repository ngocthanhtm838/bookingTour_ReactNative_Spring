package com.booking.bookingtourbe.service.auth;

import com.booking.bookingtourbe.common.ApiResponse;
import com.booking.bookingtourbe.domain.user.User;
import com.booking.bookingtourbe.dto.auth.ForgotPasswordRequest;
import com.booking.bookingtourbe.dto.auth.ResetPasswordRequest;
import com.booking.bookingtourbe.exception.BusinessException;
import com.booking.bookingtourbe.exception.ErrorCode;
import com.booking.bookingtourbe.repository.user.UserRepository;
import com.booking.bookingtourbe.service.mail.EmailService;
import java.time.Year;
import java.util.HashMap;
import java.util.Map;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
public class ForgotPasswordService {

	private final UserRepository userRepository;
	private final OtpService otpService;
	private final EmailService emailService;
	private final PasswordEncoder passwordEncoder;

	public ForgotPasswordService(UserRepository userRepository, OtpService otpService, EmailService emailService, PasswordEncoder passwordEncoder) {
		this.userRepository = userRepository;
		this.otpService = otpService;
		this.emailService = emailService;
		this.passwordEncoder = passwordEncoder;
	}

	@Transactional
	public void requestOtp(ForgotPasswordRequest request) {
		User user = userRepository.findByEmail(request.getEmail())
			.orElseThrow(() -> new BusinessException(ErrorCode.USER_NOT_FOUND, "Không tìm thấy người dùng với email này"));
		Map<String, Object> payload = otpService.generateAndStore(user, 5);
		Map<String, Object> vars = new HashMap<>();
		vars.put("fullName", user.getFullName() != null ? user.getFullName() : user.getUsername());
		vars.put("otp", payload.get("otp"));
		vars.put("expireMinutes", payload.get("expireMinutes"));
		vars.put("year", Year.now().getValue());
		emailService.sendTemplateEmail(user.getEmail(), "Mã OTP đặt lại mật khẩu", "mail/otp", vars);
	}

	@Transactional
	public void resetPassword(ResetPasswordRequest request) {
		User user = userRepository.findByEmail(request.getEmail())
			.orElseThrow(() -> new BusinessException(ErrorCode.USER_NOT_FOUND, "Không tìm thấy người dùng với email này"));
		otpService.verifyAndConsume(user, request.getOtp());
		user.setPasswordHash(passwordEncoder.encode(request.getNewPassword()));
		userRepository.save(user);
	}
}


