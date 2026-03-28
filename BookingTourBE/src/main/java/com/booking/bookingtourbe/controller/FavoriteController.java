package com.booking.bookingtourbe.controller;

import com.booking.bookingtourbe.common.ApiResponse;
import com.booking.bookingtourbe.dto.social.FavoriteResponse;
import com.booking.bookingtourbe.util.SecurityUtils;
import java.util.UUID;
import org.springframework.data.domain.Page;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;
import com.booking.bookingtourbe.service.social.FavoriteService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.Parameter;

@RestController
@RequestMapping("/favorites")
public class FavoriteController {

	private final FavoriteService favoriteService;

	public FavoriteController(FavoriteService favoriteService) {
		this.favoriteService = favoriteService;
	}

    @Operation(summary = "Thêm tour vào yêu thích")
    @PostMapping("/{tourId}")
    public ResponseEntity<ApiResponse<Void>> add(
            @Parameter(description = "UUID tour", example = "bbbbbbbb-bbbb-bbbb-bbbb-bbbbbbbbbbbb")
            @PathVariable("tourId") UUID tourId) {
		UUID userId = SecurityUtils.getCurrentUserId();
		favoriteService.add(userId, tourId);
		return ResponseEntity.ok(ApiResponse.ok(null, "Đã thêm vào yêu thích"));
	}

    @Operation(summary = "Xoá tour khỏi yêu thích")
    @DeleteMapping("/{tourId}")
    public ResponseEntity<ApiResponse<Void>> remove(
            @Parameter(description = "UUID tour", example = "bbbbbbbb-bbbb-bbbb-bbbb-bbbbbbbbbbbb")
            @PathVariable("tourId") UUID tourId) {
		UUID userId = SecurityUtils.getCurrentUserId();
		favoriteService.remove(userId, tourId);
		return ResponseEntity.ok(ApiResponse.ok(null, "Đã xoá khỏi yêu thích"));
	}

    @Operation(summary = "Danh sách yêu thích của tôi")
    @GetMapping
    public ResponseEntity<ApiResponse<Page<FavoriteResponse>>> list(
            @Parameter(description = "Trang", example = "0")
            @RequestParam(name = "page", defaultValue = "0") int page,
            @Parameter(description = "Kích thước trang", example = "10")
            @RequestParam(name = "size", defaultValue = "10") int size
    ) {
		UUID userId = SecurityUtils.getCurrentUserId();
        Page<FavoriteResponse> res = favoriteService.list(userId, page, size);
		return ResponseEntity.ok(ApiResponse.ok(res));
	}
}


