package com.booking.bookingtourbe.service.auth;

import com.booking.bookingtourbe.domain.enums.UserRole;
import com.booking.bookingtourbe.domain.user.User;
import com.booking.bookingtourbe.dto.auth.AuthResponse;
import com.booking.bookingtourbe.dto.auth.LoginRequest;
import com.booking.bookingtourbe.dto.auth.RegisterRequest;
import com.booking.bookingtourbe.exception.BusinessException;
import com.booking.bookingtourbe.exception.ErrorCode;
import com.booking.bookingtourbe.mapper.UserMapper;
import com.booking.bookingtourbe.repository.user.UserRepository;
import java.time.Instant;
import java.util.HashMap;
import java.util.Map;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
public class AuthService {

	private final UserRepository userRepository;
	private final PasswordEncoder passwordEncoder;
	private final JwtTokenService jwtTokenService;
	private final UserMapper userMapper;

	public AuthService(UserRepository userRepository, PasswordEncoder passwordEncoder, JwtTokenService jwtTokenService, UserMapper userMapper) {
		this.userRepository = userRepository;
		this.passwordEncoder = passwordEncoder;
		this.jwtTokenService = jwtTokenService;
		this.userMapper = userMapper;
	}

	@Transactional
	public AuthResponse register(RegisterRequest request) {
		if (userRepository.existsByEmail(request.getEmail())) {
			throw new BusinessException(ErrorCode.DUPLICATE_RESOURCE, "Email đã tồn tại");
		}
		if (userRepository.existsByUsername(request.getUsername())) {
			throw new BusinessException(ErrorCode.DUPLICATE_RESOURCE, "Username đã tồn tại");
		}

		User user = userMapper.toEntity(request);
		user.setPasswordHash(passwordEncoder.encode(request.getPassword()));
		user.setRole(UserRole.CUSTOMER);
		user.setActive(true);
		user = userRepository.save(user);

		Map<String, Object> claims = new HashMap<>();
		claims.put("role", user.getRole().name());
		String token = jwtTokenService.generateToken(user.getUserId().toString(), claims);

		return AuthResponse.builder()
			.accessToken(token)
			.tokenType("Bearer")
			.expiresIn(3600)
			.userId(user.getUserId())
			.username(user.getUsername())
			.email(user.getEmail())
			.issuedAt(Instant.now())
			.role(user.getRole())
			.build();
	}

	@Transactional(readOnly = true)
	public AuthResponse login(LoginRequest request) {
		User user = userRepository.findByUsername(request.getUsername())
			.orElseThrow(() -> new BusinessException(ErrorCode.AUTH_INVALID_CREDENTIALS, "Sai tên đăng nhập hoặc mật khẩu"));
		if (!passwordEncoder.matches(request.getPassword(), user.getPasswordHash())) {
			throw new BusinessException(ErrorCode.AUTH_INVALID_CREDENTIALS, "Sai tên đăng nhập hoặc mật khẩu");
		}
		if (!user.isActive()) {
			throw new BusinessException(ErrorCode.UNAUTHORIZED, "Tài khoản đang bị khóa");
		}

		Map<String, Object> claims = new HashMap<>();
		claims.put("role", user.getRole().name());
		String token = jwtTokenService.generateToken(user.getUserId().toString(), claims);
		return AuthResponse.builder()
			.accessToken(token)
			.tokenType("Bearer")
			.expiresIn(3600)
			.userId(user.getUserId())
			.username(user.getUsername())
			.email(user.getEmail())
			.issuedAt(Instant.now())
			.role(user.getRole())
			.build();
	}
}


