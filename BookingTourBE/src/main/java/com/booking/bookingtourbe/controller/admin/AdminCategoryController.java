package com.booking.bookingtourbe.controller.admin;

import com.booking.bookingtourbe.common.ApiResponse;
import com.booking.bookingtourbe.dto.taxonomy.CategoryItemResponse;
import com.booking.bookingtourbe.dto.taxonomy.CategoryUpsertRequest;
import com.booking.bookingtourbe.service.admin.AdminCategoryService;
import jakarta.validation.Valid;
import java.util.UUID;
import org.springframework.data.domain.Page;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;
import io.swagger.v3.oas.annotations.Parameter;
import com.fasterxml.jackson.databind.ObjectMapper;
import java.io.IOException;
import com.booking.bookingtourbe.exception.BusinessException;
import com.booking.bookingtourbe.exception.ErrorCode;

@RestController
@RequestMapping("/admin/categories")
public class AdminCategoryController {

    private final AdminCategoryService adminCategoryService;

    public AdminCategoryController(AdminCategoryService adminCategoryService) {
        this.adminCategoryService = adminCategoryService;
    }

    @PreAuthorize("hasAuthority('ADMIN')")
    @GetMapping
    public ResponseEntity<ApiResponse<Page<CategoryItemResponse>>> list(@RequestParam(name = "page", defaultValue = "0") int page,
                                                                        @RequestParam(name = "size", defaultValue = "10") int size) {
        return ResponseEntity.ok(ApiResponse.ok(adminCategoryService.list(page, size)));
    }

    @PreAuthorize("hasAuthority('ADMIN')")
    @GetMapping("/{id}")
    public ResponseEntity<ApiResponse<CategoryItemResponse>> get(@PathVariable("id") UUID id) {
        return ResponseEntity.ok(ApiResponse.ok(adminCategoryService.get(id)));
    }

    @PreAuthorize("hasAuthority('ADMIN')")
    @PostMapping(consumes = { MediaType.MULTIPART_FORM_DATA_VALUE })
    public ResponseEntity<ApiResponse<CategoryItemResponse>> create(
            @Parameter(required = false, description = "JSON danh mục") @RequestPart(value = "category", required = false) String category,
            @Parameter(required = false, description = "Icon file") @RequestPart(value = "icon", required = false) MultipartFile icon) throws IOException {
        if (category == null || category.isBlank()) {
            throw new BusinessException(ErrorCode.VALIDATION_FAILED, "Thiếu category JSON");
        }
        ObjectMapper om = new ObjectMapper();
        CategoryUpsertRequest request = om.readValue(category, CategoryUpsertRequest.class);
        return ResponseEntity.ok(ApiResponse.ok(adminCategoryService.create(request, icon), "Tạo danh mục thành công"));
    }


    @PreAuthorize("hasAuthority('ADMIN')")
    @PostMapping(consumes = MediaType.APPLICATION_JSON_VALUE)
    public ResponseEntity<ApiResponse<CategoryItemResponse>> createJson(@RequestBody @Valid CategoryUpsertRequest request) {
        return ResponseEntity.ok(ApiResponse.ok(adminCategoryService.create(request, null), "Tạo danh mục thành công"));
    }

    @PreAuthorize("hasAuthority('ADMIN')")
    @PatchMapping(value = "/{id}", consumes = { MediaType.MULTIPART_FORM_DATA_VALUE })
    public ResponseEntity<ApiResponse<CategoryItemResponse>> update(@PathVariable("id") UUID id,
                                                                     @Parameter(required = false, description = "JSON danh mục") @RequestPart(value = "category", required = false) String category,
                                                                     @Parameter(required = false, description = "Icon file") @RequestPart(value = "icon", required = false) MultipartFile icon) throws IOException {
        ObjectMapper om = new ObjectMapper();
        CategoryUpsertRequest request = new CategoryUpsertRequest();
        if (category != null) {
            String c = category.trim();
            if (!c.isBlank() && (c.startsWith("{") || c.startsWith("["))) {
                request = om.readValue(c, CategoryUpsertRequest.class);
            }
        }
        return ResponseEntity.ok(ApiResponse.ok(adminCategoryService.update(id, request, icon), "Cập nhật danh mục thành công"));
    }


    @PreAuthorize("hasAuthority('ADMIN')")
    @PatchMapping(value = "/{id}", consumes = MediaType.APPLICATION_JSON_VALUE)
    public ResponseEntity<ApiResponse<CategoryItemResponse>> updateJson(@PathVariable("id") UUID id,
                                                                        @RequestBody CategoryUpsertRequest request) {
        return ResponseEntity.ok(ApiResponse.ok(adminCategoryService.update(id, request, null), "Cập nhật danh mục thành công"));
    }

    @PreAuthorize("hasAuthority('ADMIN')")
    @DeleteMapping("/{id}")
    public ResponseEntity<ApiResponse<Void>> delete(@PathVariable("id") UUID id) {
        adminCategoryService.delete(id);
        return ResponseEntity.ok(ApiResponse.ok(null, "Đã xóa danh mục"));
    }
}


