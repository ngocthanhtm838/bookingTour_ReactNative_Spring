package com.booking.bookingtourbe.service.admin;

import com.booking.bookingtourbe.domain.user.User;
import com.booking.bookingtourbe.dto.user.UpdateProfileRequest;
import com.booking.bookingtourbe.dto.admin.AdminCreateProviderRequest;
import com.booking.bookingtourbe.dto.user.UserProfileResponse;
import com.booking.bookingtourbe.exception.BusinessException;
import com.booking.bookingtourbe.exception.ErrorCode;
import com.booking.bookingtourbe.mapper.UserMapper;
import com.booking.bookingtourbe.repository.user.UserRepository;
import com.booking.bookingtourbe.service.file.CloudinaryService;
import java.util.UUID;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.multipart.MultipartFile;

@Service
public class AdminUserService {

    private final UserRepository userRepository;
    private final UserMapper userMapper;
    private final CloudinaryService cloudinaryService;

    public AdminUserService(UserRepository userRepository, UserMapper userMapper, CloudinaryService cloudinaryService) {
        this.userRepository = userRepository;
        this.userMapper = userMapper;
        this.cloudinaryService = cloudinaryService;
    }

    @Transactional(readOnly = true)
    public Page<UserProfileResponse> list(String keyword, Boolean active, int page, int size) {
        Pageable pageable = PageRequest.of(Math.max(0, page), Math.max(1, size));
        return userRepository.searchExcludeAdmin(keyword, active, pageable).map(this::toResponse);
    }

    @Transactional(readOnly = true)
    public UserProfileResponse get(UUID userId) {
        User user = userRepository.findById(userId)
            .orElseThrow(() -> new BusinessException(ErrorCode.USER_NOT_FOUND, "Không tìm thấy người dùng"));
        return toResponse(user);
    }

    @Transactional
    public UserProfileResponse update(UUID userId, UpdateProfileRequest request, MultipartFile avatar) {
        User user = userRepository.findById(userId)
            .orElseThrow(() -> new BusinessException(ErrorCode.USER_NOT_FOUND, "Không tìm thấy người dùng"));
        if (avatar != null && !avatar.isEmpty()) {
            String url = cloudinaryService.uploadImage(avatar, "avatars");
            request.setAvatarUrl(url);
        }
        userMapper.updateFromProfile(request, user);
        userRepository.save(user);
        return toResponse(user);
    }

    @Transactional
    public void lock(UUID userId) {
        User user = userRepository.findById(userId)
            .orElseThrow(() -> new BusinessException(ErrorCode.USER_NOT_FOUND, "Không tìm thấy người dùng"));
        user.setActive(false);
        userRepository.save(user);
    }

    @Transactional
    public void unlock(UUID userId) {
        User user = userRepository.findById(userId)
            .orElseThrow(() -> new BusinessException(ErrorCode.USER_NOT_FOUND, "Không tìm thấy người dùng"));
        user.setActive(true);
        userRepository.save(user);
    }

    @Transactional
    public void delete(UUID userId) {
        User user = userRepository.findById(userId)
            .orElseThrow(() -> new BusinessException(ErrorCode.USER_NOT_FOUND, "Không tìm thấy người dùng"));
        userRepository.delete(user); // soft-delete
    }

    @Transactional
    public UserProfileResponse createProvider(AdminCreateProviderRequest request, MultipartFile avatar) {
        if (request.getEmail() != null && userRepository.existsByEmail(request.getEmail())) {
            throw new BusinessException(ErrorCode.DUPLICATE_RESOURCE, "Email đã tồn tại");
        }
        if (request.getUsername() != null && userRepository.existsByUsername(request.getUsername())) {
            throw new BusinessException(ErrorCode.DUPLICATE_RESOURCE, "Username đã tồn tại");
        }

        User user = new User();
        user.setUsername(request.getUsername());
        user.setEmail(request.getEmail());
        user.setPhoneNumber(request.getPhoneNumber());
        user.setFullName(request.getFullName());
        user.setGender(request.getGender());
        user.setDateOfBirth(request.getDateOfBirth());
        user.setCccdPassport(request.getCccdPassport());
        user.setAddress(request.getAddress());
        user.setRole(com.booking.bookingtourbe.domain.enums.UserRole.PROVIDER);
        user.setActive(true);
        if (avatar != null && !avatar.isEmpty()) {
            String url = cloudinaryService.uploadImage(avatar, "avatars");
            user.setAvatarUrl(url);
        }
        // Mã hoá mật khẩu
        String encoded = new org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder().encode(request.getPassword());
        user.setPasswordHash(encoded);

        user = userRepository.save(user);
        return toResponse(user);
    }
    private UserProfileResponse toResponse(User u) {
        return UserProfileResponse.builder()
            .userId(u.getUserId())
            .username(u.getUsername())
            .email(u.getEmail())
            .phoneNumber(u.getPhoneNumber())
            .fullName(u.getFullName())
            .gender(u.getGender())
            .dateOfBirth(u.getDateOfBirth())
            .cccdPassport(u.getCccdPassport())
            .address(u.getAddress())
            .avatarUrl(u.getAvatarUrl())
            .role(u.getRole())
            .isActive(u.isActive())
            .build();
    }
}


