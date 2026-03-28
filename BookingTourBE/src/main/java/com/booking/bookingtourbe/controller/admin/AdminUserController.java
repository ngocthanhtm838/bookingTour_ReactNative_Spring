package com.booking.bookingtourbe.controller.admin;

import com.booking.bookingtourbe.common.ApiResponse;
import com.booking.bookingtourbe.dto.user.UpdateProfileRequest;
import com.booking.bookingtourbe.dto.admin.AdminCreateProviderRequest;
import com.booking.bookingtourbe.dto.user.UserProfileResponse;
import com.booking.bookingtourbe.service.admin.AdminUserService;
import jakarta.validation.Valid;
import java.util.UUID;
import org.springframework.data.domain.Page;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;
import com.fasterxml.jackson.databind.ObjectMapper;
import java.io.IOException;
import com.booking.bookingtourbe.exception.BusinessException;
import com.booking.bookingtourbe.exception.ErrorCode;

@RestController
@RequestMapping("/admin/users")
public class AdminUserController {

    private final AdminUserService adminUserService;

    public AdminUserController(AdminUserService adminUserService) {
        this.adminUserService = adminUserService;
    }

    @PreAuthorize("hasAuthority('ADMIN')")
    @GetMapping
    public ResponseEntity<ApiResponse<Page<UserProfileResponse>>> list(@RequestParam(name = "keyword", required = false) String keyword,
                                                                       @RequestParam(name = "active", required = false) Boolean active,
                                                                       @RequestParam(name = "page", defaultValue = "0") int page,
                                                                       @RequestParam(name = "size", defaultValue = "10") int size) {
        return ResponseEntity.ok(ApiResponse.ok(adminUserService.list(keyword, active, page, size)));
    }

    @PreAuthorize("hasAuthority('ADMIN')")
    @GetMapping("/{id}")
    public ResponseEntity<ApiResponse<UserProfileResponse>> get(@PathVariable("id") UUID id) {
        return ResponseEntity.ok(ApiResponse.ok(adminUserService.get(id)));
    }

    @PreAuthorize("hasAuthority('ADMIN')")
    @PatchMapping(value = "/{id}", consumes = { MediaType.MULTIPART_FORM_DATA_VALUE })
    public ResponseEntity<ApiResponse<UserProfileResponse>> update(@PathVariable("id") UUID id,
                                                                   @RequestPart(value = "profile", required = false) String profile,
                                                                   @RequestPart(value = "avatar", required = false) MultipartFile avatar) throws IOException {
        ObjectMapper om = new ObjectMapper();
        UpdateProfileRequest request = new UpdateProfileRequest();
        if (profile != null) {
            String p = profile.trim();
            if (!p.isBlank() && (p.startsWith("{") || p.startsWith("["))) {
                request = om.readValue(p, UpdateProfileRequest.class);
            }
        }
        return ResponseEntity.ok(ApiResponse.ok(adminUserService.update(id, request, avatar), "Cập nhật người dùng thành công"));
    }


    @PreAuthorize("hasAuthority('ADMIN')")
    @PatchMapping(value = "/{id}", consumes = MediaType.APPLICATION_JSON_VALUE)
    public ResponseEntity<ApiResponse<UserProfileResponse>> updateJson(@PathVariable("id") UUID id,
                                                                       @RequestBody UpdateProfileRequest request) {
        return ResponseEntity.ok(ApiResponse.ok(adminUserService.update(id, request, null), "Cập nhật người dùng thành công"));
    }

    @PreAuthorize("hasAuthority('ADMIN')")
    @PostMapping(value = "/providers", consumes = { MediaType.MULTIPART_FORM_DATA_VALUE })
    public ResponseEntity<ApiResponse<UserProfileResponse>> createProvider(
            @RequestPart(value = "profile", required = false) String profile,
            @RequestPart(value = "avatar", required = false) MultipartFile avatar) throws IOException {
        if (profile == null || profile.isBlank()) {
            throw new BusinessException(ErrorCode.VALIDATION_FAILED, "Thiếu profile JSON");
        }
        ObjectMapper om = new ObjectMapper();
        AdminCreateProviderRequest request = om.readValue(profile, AdminCreateProviderRequest.class);
        return ResponseEntity.ok(ApiResponse.ok(adminUserService.createProvider(request, avatar), "Tạo tài khoản Provider thành công"));
    }


    @PreAuthorize("hasAuthority('ADMIN')")
    @PostMapping(value = "/providers", consumes = MediaType.APPLICATION_JSON_VALUE)
    public ResponseEntity<ApiResponse<UserProfileResponse>> createProviderJson(
            @RequestBody @jakarta.validation.Valid AdminCreateProviderRequest request) {
        return ResponseEntity.ok(ApiResponse.ok(adminUserService.createProvider(request, null), "Tạo tài khoản Provider thành công"));
    }

    @PreAuthorize("hasAuthority('ADMIN')")
    @PostMapping("/{id}/lock")
    public ResponseEntity<ApiResponse<Void>> lock(@PathVariable("id") UUID id) {
        adminUserService.lock(id);
        return ResponseEntity.ok(ApiResponse.ok(null, "Đã khóa tài khoản"));
    }

    @PreAuthorize("hasAuthority('ADMIN')")
    @PostMapping("/{id}/unlock")
    public ResponseEntity<ApiResponse<Void>> unlock(@PathVariable("id") UUID id) {
        adminUserService.unlock(id);
        return ResponseEntity.ok(ApiResponse.ok(null, "Đã mở khóa tài khoản"));
    }

    @PreAuthorize("hasAuthority('ADMIN')")
    @DeleteMapping("/{id}")
    public ResponseEntity<ApiResponse<Void>> delete(@PathVariable("id") UUID id) {
        adminUserService.delete(id);
        return ResponseEntity.ok(ApiResponse.ok(null, "Đã xóa người dùng"));
    }
}


