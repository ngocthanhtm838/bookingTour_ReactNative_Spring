package com.booking.bookingtourbe.controller.admin;

import com.booking.bookingtourbe.common.ApiResponse;
import com.booking.bookingtourbe.dto.provider.RevenueSummaryResponse;
import com.booking.bookingtourbe.dto.provider.RevenueTimeseriesItem;
import com.booking.bookingtourbe.service.admin.AdminRevenueService;
import java.time.LocalDate;
import org.springframework.format.annotation.DateTimeFormat;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/admin/revenue")
public class AdminRevenueController {

    private final AdminRevenueService adminRevenueService;

    public AdminRevenueController(AdminRevenueService adminRevenueService) {
        this.adminRevenueService = adminRevenueService;
    }

    @PreAuthorize("hasAuthority('ADMIN')")
    @GetMapping("/summary")
    public ResponseEntity<ApiResponse<RevenueSummaryResponse>> summary(
            @RequestParam(name = "from", required = false) @DateTimeFormat(iso = DateTimeFormat.ISO.DATE) LocalDate from,
            @RequestParam(name = "to", required = false) @DateTimeFormat(iso = DateTimeFormat.ISO.DATE) LocalDate to) {
        return ResponseEntity.ok(ApiResponse.ok(adminRevenueService.summary(from, to)));
    }

    @PreAuthorize("hasAuthority('ADMIN')")
    @GetMapping("/timeseries")
    public ResponseEntity<ApiResponse<java.util.List<RevenueTimeseriesItem>>> timeseries(
            @RequestParam(name = "from", required = false) @DateTimeFormat(iso = DateTimeFormat.ISO.DATE) LocalDate from,
            @RequestParam(name = "to", required = false) @DateTimeFormat(iso = DateTimeFormat.ISO.DATE) LocalDate to) {
        return ResponseEntity.ok(ApiResponse.ok(adminRevenueService.timeseries(from, to)));
    }
}


