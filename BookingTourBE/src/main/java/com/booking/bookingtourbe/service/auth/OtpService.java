package com.booking.bookingtourbe.service.auth;

import com.booking.bookingtourbe.domain.user.PasswordResetToken;
import com.booking.bookingtourbe.domain.user.User;
import com.booking.bookingtourbe.exception.BusinessException;
import com.booking.bookingtourbe.exception.ErrorCode;
import com.booking.bookingtourbe.repository.user.PasswordResetTokenRepository;
import java.security.SecureRandom;
import java.time.Instant;
import java.time.temporal.ChronoUnit;
import java.util.HashMap;
import java.util.Map;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
public class OtpService {

	private static final SecureRandom RANDOM = new SecureRandom();
	private final PasswordResetTokenRepository tokenRepository;
	private final BCryptPasswordEncoder otpEncoder = new BCryptPasswordEncoder();

	public OtpService(PasswordResetTokenRepository tokenRepository) {
		this.tokenRepository = tokenRepository;
	}

	@Transactional
	public Map<String, Object> generateAndStore(User user, int expireMinutes) {
		String otp = String.format("%06d", RANDOM.nextInt(1_000_000));
		String hash = otpEncoder.encode(otp);
		PasswordResetToken token = new PasswordResetToken();
		token.setUser(user);
		token.setOtpHash(hash);
		token.setExpiresAt(Instant.now().plus(expireMinutes, ChronoUnit.MINUTES));
		tokenRepository.save(token);
		Map<String, Object> payload = new HashMap<>();
		payload.put("otp", otp);
		payload.put("expireMinutes", expireMinutes);
		return payload;
	}

	@Transactional
	public void verifyAndConsume(User user, String otp) {
		PasswordResetToken token = tokenRepository
			.findTopByUserAndUsedFalseAndExpiresAtAfterOrderByCreatedAtDesc(user, Instant.now())
			.orElseThrow(() -> new BusinessException(ErrorCode.OTP_EXPIRED, "OTP không tồn tại hoặc đã hết hạn"));
		boolean matched = otpEncoder.matches(otp, token.getOtpHash());
		if (!matched) {
			throw new BusinessException(ErrorCode.OTP_INVALID, "OTP không chính xác");
		}
		token.setUsed(true);
		tokenRepository.save(token);
	}
}


