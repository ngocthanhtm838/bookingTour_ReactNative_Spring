package com.booking.bookingtourbe.service.user;

import com.booking.bookingtourbe.domain.user.User;
import com.booking.bookingtourbe.dto.user.ChangePasswordRequest;
import com.booking.bookingtourbe.dto.user.UpdateProfileRequest;
import com.booking.bookingtourbe.dto.user.UserProfileResponse;
import com.booking.bookingtourbe.exception.BusinessException;
import com.booking.bookingtourbe.exception.ErrorCode;
import com.booking.bookingtourbe.mapper.UserMapper;
import com.booking.bookingtourbe.repository.user.UserRepository;
import com.booking.bookingtourbe.service.file.CloudinaryService;
import java.util.UUID;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
public class UserService {

	private final UserRepository userRepository;
	private final UserMapper userMapper;
    private final PasswordEncoder passwordEncoder;
    private final CloudinaryService cloudinaryService;

    public UserService(UserRepository userRepository, UserMapper userMapper, PasswordEncoder passwordEncoder, CloudinaryService cloudinaryService) {
		this.userRepository = userRepository;
		this.userMapper = userMapper;
        this.passwordEncoder = passwordEncoder;
        this.cloudinaryService = cloudinaryService;
	}

	@Transactional(readOnly = true)
	public UserProfileResponse getProfile(UUID userId) {
		User user = userRepository.findById(userId)
			.orElseThrow(() -> new BusinessException(ErrorCode.USER_NOT_FOUND, "Không tìm thấy người dùng"));
		return UserProfileResponse.builder()
			.userId(user.getUserId())
			.username(user.getUsername())
			.email(user.getEmail())
			.phoneNumber(user.getPhoneNumber())
			.fullName(user.getFullName())
			.gender(user.getGender())
			.dateOfBirth(user.getDateOfBirth())
			.cccdPassport(user.getCccdPassport())
			.address(user.getAddress())
			.avatarUrl(user.getAvatarUrl())
			.role(user.getRole())
			.build();
	}

	@Transactional
	public UserProfileResponse updateProfile(UUID userId, UpdateProfileRequest request) {
		User user = userRepository.findById(userId)
			.orElseThrow(() -> new BusinessException(ErrorCode.USER_NOT_FOUND, "Không tìm thấy người dùng"));

		if (request.getEmail() != null && !request.getEmail().equalsIgnoreCase(user.getEmail()) && userRepository.existsByEmail(request.getEmail())) {
			throw new BusinessException(ErrorCode.DUPLICATE_RESOURCE, "Email đã được sử dụng");
		}

		userMapper.updateFromProfile(request, user);
		user = userRepository.save(user);
		return getProfile(user.getUserId());
	}

    @Transactional
    public UserProfileResponse updateProfileWithAvatar(UUID userId, UpdateProfileRequest request, org.springframework.web.multipart.MultipartFile avatar) {
        if (avatar != null && !avatar.isEmpty()) {
            String url = cloudinaryService.uploadImage(avatar, "avatars");
            request.setAvatarUrl(url);
        }
        return updateProfile(userId, request);
    }

	@Transactional
	public void changePassword(UUID userId, ChangePasswordRequest request) {
		User user = userRepository.findById(userId)
			.orElseThrow(() -> new BusinessException(ErrorCode.USER_NOT_FOUND, "Không tìm thấy người dùng"));
		if (!passwordEncoder.matches(request.getCurrentPassword(), user.getPasswordHash())) {
			throw new BusinessException(ErrorCode.AUTH_INVALID_CREDENTIALS, "Mật khẩu hiện tại không đúng");
		}
		user.setPasswordHash(passwordEncoder.encode(request.getNewPassword()));
		userRepository.save(user);
	}
}


