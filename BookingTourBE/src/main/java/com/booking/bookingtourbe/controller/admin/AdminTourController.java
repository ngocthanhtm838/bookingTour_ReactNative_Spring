package com.booking.bookingtourbe.controller.admin;

import com.booking.bookingtourbe.common.ApiResponse;
import com.booking.bookingtourbe.domain.enums.TourStatus;
import com.booking.bookingtourbe.dto.admin.AdminTourItemResponse;
import com.booking.bookingtourbe.service.admin.AdminTourService;
import java.math.BigDecimal;
import java.util.UUID;
import org.springframework.data.domain.Page;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PatchMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/admin/tours")
public class AdminTourController {

    private final AdminTourService adminTourService;

    public AdminTourController(AdminTourService adminTourService) {
        this.adminTourService = adminTourService;
    }

    @PreAuthorize("hasAuthority('ADMIN')")
    @GetMapping
    public ResponseEntity<ApiResponse<Page<AdminTourItemResponse>>> search(
            @RequestParam(name = "keyword", required = false) String keyword,
            @RequestParam(name = "categoryId", required = false) UUID categoryId,
            @RequestParam(name = "providerId", required = false) UUID providerId,
            @RequestParam(name = "status", required = false) TourStatus status,
            @RequestParam(name = "minPrice", required = false) BigDecimal minPrice,
            @RequestParam(name = "maxPrice", required = false) BigDecimal maxPrice,
            @RequestParam(name = "page", required = false, defaultValue = "0") int page,
            @RequestParam(name = "size", required = false, defaultValue = "10") int size,
            @RequestParam(name = "sortBy", required = false, defaultValue = "createdAt") String sortBy,
            @RequestParam(name = "direction", required = false, defaultValue = "desc") String direction) {
        return ResponseEntity.ok(ApiResponse.ok(adminTourService.search(keyword, categoryId, providerId, status, minPrice, maxPrice, page, size, sortBy, direction)));
    }

    @PreAuthorize("hasAuthority('ADMIN')")
    @PatchMapping("/{id}/status")
    public ResponseEntity<ApiResponse<Void>> changeStatus(@PathVariable("id") UUID id,
                                                          @RequestParam(name = "status") com.booking.bookingtourbe.domain.enums.TourStatus status) {
        adminTourService.changeStatus(id, status);
        return ResponseEntity.ok(ApiResponse.ok(null, "Cập nhật trạng thái tour thành công"));
    }

    @PreAuthorize("hasAuthority('ADMIN')")
    @GetMapping("/{id}")
    public ResponseEntity<ApiResponse<com.booking.bookingtourbe.dto.admin.AdminTourDetailResponse>> getDetail(@PathVariable("id") UUID id) {
        return ResponseEntity.ok(ApiResponse.ok(adminTourService.getDetail(id)));
    }
}


