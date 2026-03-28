package com.booking.bookingtourbe.controller;

import com.booking.bookingtourbe.common.ApiResponse;
import com.booking.bookingtourbe.dto.provider.ProviderCompanyResponse;
import com.booking.bookingtourbe.dto.provider.UpdateProviderCompanyRequest;
import com.booking.bookingtourbe.service.provider.ProviderCompanyService;
import com.booking.bookingtourbe.util.SecurityUtils;
import jakarta.validation.Valid;
import java.util.UUID;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.http.MediaType;
import org.springframework.web.bind.annotation.RequestPart;
import org.springframework.web.multipart.MultipartFile;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PatchMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;
import io.swagger.v3.oas.annotations.Operation;
import com.fasterxml.jackson.databind.ObjectMapper;
import java.io.IOException;
import com.booking.bookingtourbe.exception.BusinessException;
import com.booking.bookingtourbe.exception.ErrorCode;

@RestController
@RequestMapping("/provider/company")
public class ProviderCompanyController {

    private final ProviderCompanyService providerCompanyService;

    public ProviderCompanyController(ProviderCompanyService providerCompanyService) {
        this.providerCompanyService = providerCompanyService;
    }

    @PreAuthorize("hasAuthority('PROVIDER')")
    @Operation(summary = "Thông tin công ty của tôi (Provider)")
    @GetMapping
    public ResponseEntity<ApiResponse<ProviderCompanyResponse>> getMyCompany() {
        UUID providerId = SecurityUtils.getCurrentUserId();
        return ResponseEntity.ok(ApiResponse.ok(providerCompanyService.getMyCompany(providerId)));
    }

    @PreAuthorize("hasAuthority('PROVIDER')")
    @Operation(summary = "Cập nhật thông tin công ty + upload logo (multipart)")
    @PatchMapping(consumes = { MediaType.MULTIPART_FORM_DATA_VALUE })
    public ResponseEntity<ApiResponse<ProviderCompanyResponse>> updateMyCompany(
            @RequestPart(value = "company", required = false) String company,
            @RequestPart(value = "logo", required = false) MultipartFile logo
    ) throws IOException {
        UUID providerId = SecurityUtils.getCurrentUserId();
        UpdateProviderCompanyRequest request = new UpdateProviderCompanyRequest();
        if (company != null) {
            String trimmed = company.trim();
            if (!trimmed.isBlank() && (trimmed.startsWith("{") || trimmed.startsWith("["))) {
                ObjectMapper objectMapper = new ObjectMapper();
                request = objectMapper.readValue(trimmed, UpdateProviderCompanyRequest.class);
            }
        }
        return ResponseEntity.ok(ApiResponse.ok(providerCompanyService.upsertMyCompanyWithLogo(providerId, request, logo), "Cập nhật thành công"));
    }
}


