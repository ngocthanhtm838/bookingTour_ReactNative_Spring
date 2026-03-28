package com.booking.bookingtourbe.controller;

import com.booking.bookingtourbe.common.ApiResponse;
import com.booking.bookingtourbe.dto.taxonomy.CategoryItemResponse;
import com.booking.bookingtourbe.service.taxonomy.CategoryService;
import java.util.List;
import io.swagger.v3.oas.annotations.Operation;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/categories")
public class CategoryController {

    private final CategoryService categoryService;

    public CategoryController(CategoryService categoryService) {
        this.categoryService = categoryService;
    }

    @Operation(summary = "Danh sách danh mục tour (public)")
    @GetMapping
    public ResponseEntity<ApiResponse<List<CategoryItemResponse>>> list() {
        return ResponseEntity.ok(ApiResponse.ok(categoryService.listAll()));
    }
}


