package com.booking.bookingtourbe.controller;

import com.booking.bookingtourbe.common.ApiResponse;
import com.booking.bookingtourbe.domain.enums.BookingStatus;
import com.booking.bookingtourbe.dto.provider.ProviderBookingItemResponse;
import com.booking.bookingtourbe.service.provider.ProviderBookingService;
import com.booking.bookingtourbe.util.SecurityUtils;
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
@RequestMapping("/provider/bookings")
public class ProviderBookingController {

    private final ProviderBookingService providerBookingService;

    public ProviderBookingController(ProviderBookingService providerBookingService) {
        this.providerBookingService = providerBookingService;
    }

    @PreAuthorize("hasAuthority('PROVIDER')")
    @GetMapping
    public ResponseEntity<ApiResponse<Page<ProviderBookingItemResponse>>> list(
            @RequestParam(name = "tourId", required = false) UUID tourId,
            @RequestParam(name = "status", required = false) BookingStatus status,
            @RequestParam(name = "page", required = false, defaultValue = "0") int page,
            @RequestParam(name = "size", required = false, defaultValue = "10") int size) {
        UUID providerId = SecurityUtils.getCurrentUserId();
        return ResponseEntity.ok(ApiResponse.ok(providerBookingService.list(providerId, tourId, status, page, size)));
    }

    @PreAuthorize("hasAuthority('PROVIDER')")
    @PatchMapping("/{bookingId}/status")
    public ResponseEntity<ApiResponse<Void>> updateStatus(@PathVariable("bookingId") UUID bookingId, @RequestParam(name = "status") BookingStatus status) {
        UUID providerId = SecurityUtils.getCurrentUserId();
        providerBookingService.updateStatus(providerId, bookingId, status);
        return ResponseEntity.ok(ApiResponse.ok(null, "Cập nhật trạng thái thành công"));
    }

    @PreAuthorize("hasAuthority('PROVIDER')")
    @GetMapping("/{bookingId}")
    public ResponseEntity<ApiResponse<com.booking.bookingtourbe.dto.provider.ProviderBookingDetailResponse>> getDetail(
            @PathVariable("bookingId") UUID bookingId) {
        UUID providerId = SecurityUtils.getCurrentUserId();
        return ResponseEntity.ok(ApiResponse.ok(providerBookingService.getDetail(providerId, bookingId)));
    }
}


