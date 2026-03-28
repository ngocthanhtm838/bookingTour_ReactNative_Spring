package com.booking.bookingtourbe.controller.admin;

import com.booking.bookingtourbe.common.ApiResponse;
import com.booking.bookingtourbe.dto.social.FeedbackResponse;
import com.booking.bookingtourbe.service.admin.AdminFeedbackService;
import java.util.UUID;
import org.springframework.data.domain.Page;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/admin/feedbacks")
public class AdminFeedbackController {

    private final AdminFeedbackService adminFeedbackService;

    public AdminFeedbackController(AdminFeedbackService adminFeedbackService) {
        this.adminFeedbackService = adminFeedbackService;
    }

    @PreAuthorize("hasAuthority('ADMIN')")
    @GetMapping
    public ResponseEntity<ApiResponse<Page<FeedbackResponse>>> list(
            @RequestParam(name = "providerId", required = false) UUID providerId,
            @RequestParam(name = "tourId", required = false) UUID tourId,
            @RequestParam(name = "page", defaultValue = "0") int page,
            @RequestParam(name = "size", defaultValue = "10") int size) {
        Page<FeedbackResponse> res = tourId != null
            ? adminFeedbackService.listByTour(tourId, page, size)
            : adminFeedbackService.listByProvider(providerId, page, size);
        return ResponseEntity.ok(ApiResponse.ok(res));
    }

    @PreAuthorize("hasAuthority('ADMIN')")
    @DeleteMapping("/{id}")
    public ResponseEntity<ApiResponse<Void>> delete(@PathVariable("id") UUID id) {
        adminFeedbackService.delete(id);
        return ResponseEntity.ok(ApiResponse.ok(null, "Đã xóa feedback"));
    }
}


