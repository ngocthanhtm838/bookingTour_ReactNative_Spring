package com.booking.bookingtourbe.controller;

import com.booking.bookingtourbe.common.ApiResponse;
import com.booking.bookingtourbe.domain.enums.TourStatus;
import com.booking.bookingtourbe.dto.tour.TourDetailDto;
import com.booking.bookingtourbe.dto.tour.TourItemDto;
import com.booking.bookingtourbe.service.tour.TourService;
import java.math.BigDecimal;
import java.util.UUID;
import org.springframework.data.domain.Page;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.Parameter;

@RestController
@RequestMapping("/tours")
public class TourController {

	private final TourService tourService;

	public TourController(TourService tourService) {
		this.tourService = tourService;
	}

    @Operation(summary = "Tìm kiếm/Phân trang Tour")
    @GetMapping
	public ResponseEntity<ApiResponse<Page<TourItemDto>>> search(
            @Parameter(description = "Từ khóa tìm kiếm", example = "phu quoc")
            @RequestParam(name = "keyword", required = false) String keyword,
            @Parameter(description = "UUID category", example = "11111111-1111-1111-1111-111111111111")
            @RequestParam(name = "categoryId", required = false) UUID categoryId,
            @Parameter(description = "UUID provider", example = "aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaaaa")
            @RequestParam(name = "providerId", required = false) UUID providerId,
            @Parameter(description = "Trạng thái tour", example = "ACTIVE")
            @RequestParam(name = "status", required = false) TourStatus status,
            @Parameter(description = "Giá tối thiểu", example = "1000000")
            @RequestParam(name = "minPrice", required = false) BigDecimal minPrice,
            @Parameter(description = "Giá tối đa", example = "10000000")
            @RequestParam(name = "maxPrice", required = false) BigDecimal maxPrice,
            @Parameter(description = "Trang", example = "0")
            @RequestParam(name = "page", defaultValue = "0") int page,
            @Parameter(description = "Kích thước trang", example = "12")
            @RequestParam(name = "size", defaultValue = "12") int size,
            @Parameter(description = "Trường sắp xếp", example = "createdAt")
            @RequestParam(name = "sortBy", required = false, defaultValue = "createdAt") String sortBy,
            @Parameter(description = "Thứ tự sắp xếp", example = "desc")
            @RequestParam(name = "direction", required = false, defaultValue = "desc") String direction
	) {
		Page<TourItemDto> result = tourService.search(keyword, categoryId, providerId, status, minPrice, maxPrice, page, size, sortBy, direction);
		return ResponseEntity.ok(ApiResponse.ok(result));
	}

    @Operation(summary = "Chi tiết Tour")
    @GetMapping("/{id}")
    public ResponseEntity<ApiResponse<TourDetailDto>> getById(
            @Parameter(description = "UUID tour", example = "bbbbbbbb-bbbb-bbbb-bbbb-bbbbbbbbbbbb")
            @PathVariable("id") UUID id) {
		TourDetailDto dto = tourService.getById(id);
		return ResponseEntity.ok(ApiResponse.ok(dto));
	}
}


