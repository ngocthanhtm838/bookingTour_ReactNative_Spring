package com.booking.bookingtourbe.controller;

import com.booking.bookingtourbe.common.ApiResponse;
import com.booking.bookingtourbe.dto.provider.RevenueSummaryResponse;
import com.booking.bookingtourbe.dto.provider.TourRevenueItemResponse;
import com.booking.bookingtourbe.service.provider.ProviderRevenueService;
import com.booking.bookingtourbe.util.SecurityUtils;
import java.time.LocalDate;
import java.util.UUID;
import org.springframework.data.domain.Page;
import org.springframework.format.annotation.DateTimeFormat;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/provider/revenue")
public class ProviderRevenueController {

    private final ProviderRevenueService providerRevenueService;

    public ProviderRevenueController(ProviderRevenueService providerRevenueService) {
        this.providerRevenueService = providerRevenueService;
    }

    @PreAuthorize("hasAuthority('PROVIDER')")
    @GetMapping("/summary")
    public ResponseEntity<ApiResponse<RevenueSummaryResponse>> summary(
            @RequestParam(name = "from", required = false) @DateTimeFormat(iso = DateTimeFormat.ISO.DATE) LocalDate from,
            @RequestParam(name = "to", required = false) @DateTimeFormat(iso = DateTimeFormat.ISO.DATE) LocalDate to) {
        UUID providerId = SecurityUtils.getCurrentUserId();
        return ResponseEntity.ok(ApiResponse.ok(providerRevenueService.summary(providerId, from, to)));
    }

    @PreAuthorize("hasAuthority('PROVIDER')")
    @GetMapping("/tours")
    public ResponseEntity<ApiResponse<Page<TourRevenueItemResponse>>> byTour(
            @RequestParam(name = "from", required = false) @DateTimeFormat(iso = DateTimeFormat.ISO.DATE) LocalDate from,
            @RequestParam(name = "to", required = false) @DateTimeFormat(iso = DateTimeFormat.ISO.DATE) LocalDate to,
            @RequestParam(name = "page", required = false, defaultValue = "0") int page,
            @RequestParam(name = "size", required = false, defaultValue = "10") int size) {
        UUID providerId = SecurityUtils.getCurrentUserId();
        return ResponseEntity.ok(ApiResponse.ok(providerRevenueService.byTour(providerId, from, to, page, size)));
    }

    @PreAuthorize("hasAuthority('PROVIDER')")
    @GetMapping("/timeseries")
    public ResponseEntity<ApiResponse<java.util.List<com.booking.bookingtourbe.dto.provider.RevenueTimeseriesItem>>> timeseries(
            @RequestParam(name = "from", required = false) @DateTimeFormat(iso = DateTimeFormat.ISO.DATE) LocalDate from,
            @RequestParam(name = "to", required = false) @DateTimeFormat(iso = DateTimeFormat.ISO.DATE) LocalDate to,
            @RequestParam(name = "tourId", required = false) UUID tourId) {
        UUID providerId = SecurityUtils.getCurrentUserId();
        if (tourId != null) {
            return ResponseEntity.ok(ApiResponse.ok(providerRevenueService.timeseriesByTour(providerId, tourId, from, to)));
        }
        return ResponseEntity.ok(ApiResponse.ok(providerRevenueService.timeseries(providerId, from, to)));
    }
}


