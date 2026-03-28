package com.booking.bookingtourbe.controller;

import com.booking.bookingtourbe.common.ApiResponse;
import com.booking.bookingtourbe.domain.enums.TourStatus;
import com.booking.bookingtourbe.dto.provider.ProviderTourCreateRequest;
import com.booking.bookingtourbe.dto.provider.ProviderTourResponse;
import com.booking.bookingtourbe.dto.provider.ProviderTourUpdateRequest;
import com.booking.bookingtourbe.service.provider.ProviderTourService;
import com.booking.bookingtourbe.util.SecurityUtils;
import jakarta.validation.Valid;
import java.util.List;
import java.util.UUID;
import org.springframework.data.domain.Page;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

@RestController
@RequestMapping("/provider/tours")
public class ProviderTourController {

    private final ProviderTourService providerTourService;

    public ProviderTourController(ProviderTourService providerTourService) {
        this.providerTourService = providerTourService;
    }

    @PreAuthorize("hasAuthority('PROVIDER')")
    @GetMapping
    public ResponseEntity<ApiResponse<Page<ProviderTourResponse>>> list(
            @RequestParam(name = "keyword", required = false) String keyword,
            @RequestParam(name = "categoryId", required = false) UUID categoryId,
            @RequestParam(name = "status", required = false) TourStatus status,
            @RequestParam(name = "minPrice", required = false) java.math.BigDecimal minPrice,
            @RequestParam(name = "maxPrice", required = false) java.math.BigDecimal maxPrice,
            @RequestParam(name = "page", required = false, defaultValue = "0") int page,
            @RequestParam(name = "size", required = false, defaultValue = "10") int size,
            @RequestParam(name = "sortBy", required = false, defaultValue = "createdAt") String sortBy,
            @RequestParam(name = "direction", required = false, defaultValue = "desc") String direction) {
        UUID providerId = SecurityUtils.getCurrentUserId();
        Page<ProviderTourResponse> result = providerTourService.listMyTours(providerId, keyword, categoryId, status, minPrice, maxPrice, page, size, sortBy, direction);
        return ResponseEntity.ok(ApiResponse.ok(result));
    }

    @PreAuthorize("hasAuthority('PROVIDER')")
    @GetMapping("/{tourId}")
    public ResponseEntity<ApiResponse<ProviderTourResponse>> getById(@PathVariable("tourId") UUID tourId) {
        UUID providerId = SecurityUtils.getCurrentUserId();
        return ResponseEntity.ok(ApiResponse.ok(providerTourService.getDetail(providerId, tourId)));
    }

    @PreAuthorize("hasAuthority('PROVIDER')")
    @PostMapping(consumes = { MediaType.MULTIPART_FORM_DATA_VALUE })
    public ResponseEntity<ApiResponse<ProviderTourResponse>> create(
            @RequestPart("tour") String tour,
            @RequestPart(value = "images", required = false) List<MultipartFile> images) throws java.io.IOException {
        UUID providerId = SecurityUtils.getCurrentUserId();
        com.fasterxml.jackson.databind.ObjectMapper om = new com.fasterxml.jackson.databind.ObjectMapper();
        ProviderTourCreateRequest req = om.readValue(tour, ProviderTourCreateRequest.class);
        return ResponseEntity.ok(ApiResponse.ok(providerTourService.create(providerId, req, images), "Tạo tour thành công"));
    }

    @PreAuthorize("hasAuthority('PROVIDER')")
    @PatchMapping(value = "/{tourId}", consumes = { MediaType.MULTIPART_FORM_DATA_VALUE })
    public ResponseEntity<ApiResponse<ProviderTourResponse>> update(
            @PathVariable("tourId") UUID tourId,
            @RequestPart(value = "tour", required = false) String tour,
            @RequestPart(value = "images", required = false) List<MultipartFile> images) throws java.io.IOException {
        UUID providerId = SecurityUtils.getCurrentUserId();
        ProviderTourUpdateRequest req = new ProviderTourUpdateRequest();
        if (tour != null && tour.trim().startsWith("{")) {
            com.fasterxml.jackson.databind.ObjectMapper om = new com.fasterxml.jackson.databind.ObjectMapper();
            req = om.readValue(tour, ProviderTourUpdateRequest.class);
        }
        return ResponseEntity.ok(ApiResponse.ok(providerTourService.update(providerId, tourId, req, images), "Cập nhật tour thành công"));
    }

    @PreAuthorize("hasAuthority('PROVIDER')")
    @PatchMapping("/{tourId}/status")
    public ResponseEntity<ApiResponse<Void>> changeStatus(
            @PathVariable("tourId") UUID tourId,
            @RequestParam(name = "status") TourStatus status) {
        UUID providerId = SecurityUtils.getCurrentUserId();
        providerTourService.changeStatus(providerId, tourId, status);
        return ResponseEntity.ok(ApiResponse.ok(null, "Cập nhật trạng thái thành công"));
    }

    @PreAuthorize("hasAuthority('PROVIDER')")
    @DeleteMapping("/{tourId}")
    public ResponseEntity<ApiResponse<Void>> delete(@PathVariable("tourId") UUID tourId) {
        UUID providerId = SecurityUtils.getCurrentUserId();
        providerTourService.delete(providerId, tourId);
        return ResponseEntity.ok(ApiResponse.ok(null, "Đã xoá tour"));
    }
}


