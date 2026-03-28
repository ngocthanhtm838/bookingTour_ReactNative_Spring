package com.booking.bookingtourbe.controller;

import com.booking.bookingtourbe.common.ApiResponse;
import com.booking.bookingtourbe.dto.social.FeedbackCreateRequest;
import com.booking.bookingtourbe.dto.social.FeedbackResponse;
import com.booking.bookingtourbe.service.social.FeedbackService;
import com.booking.bookingtourbe.util.SecurityUtils;
import jakarta.validation.Valid;
import java.util.UUID;
import org.springframework.data.domain.Page;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.Parameter;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/tours/{tourId}/feedbacks")
public class FeedbackController {

    private final FeedbackService feedbackService;

    public FeedbackController(FeedbackService feedbackService) {
        this.feedbackService = feedbackService;
    }

    @Operation(summary = "Tạo đánh giá cho tour")
    @PostMapping
    public ResponseEntity<ApiResponse<FeedbackResponse>> create(
            @Parameter(description = "UUID tour", example = "bbbbbbbb-bbbb-bbbb-bbbb-bbbbbbbbbbbb")
            @PathVariable("tourId") UUID tourId,
            @Valid @RequestBody FeedbackCreateRequest request) {
        UUID customerId = SecurityUtils.getCurrentUserId();
        FeedbackResponse res = feedbackService.create(customerId, tourId, request);
        return ResponseEntity.ok(ApiResponse.ok(res, "Đánh giá thành công"));
    }

    @Operation(summary = "Danh sách đánh giá theo tourId")
    @GetMapping
    public ResponseEntity<ApiResponse<Page<FeedbackResponse>>> list(
            @Parameter(description = "UUID tour", example = "bbbbbbbb-bbbb-bbbb-bbbb-bbbbbbbbbbbb")
            @PathVariable("tourId") UUID tourId,
            @RequestParam(name = "page", required = false, defaultValue = "0") int page,
            @RequestParam(name = "size", required = false, defaultValue = "10") int size) {
        Page<FeedbackResponse> res = feedbackService.listByTour(tourId, page, size);
        return ResponseEntity.ok(ApiResponse.ok(res));
    }
}


