package com.booking.bookingtourbe.controller;

import com.booking.bookingtourbe.common.ApiResponse;
import com.booking.bookingtourbe.domain.enums.BookingStatus;
import com.booking.bookingtourbe.dto.booking.BookingResponse;
import com.booking.bookingtourbe.dto.booking.CreateBookingRequest;
import com.booking.bookingtourbe.service.booking.BookingService;
import com.booking.bookingtourbe.util.SecurityUtils;
import jakarta.validation.Valid;
import java.util.UUID;
import org.springframework.data.domain.Page;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.media.Content;
import io.swagger.v3.oas.annotations.media.ExampleObject;

@RestController
@RequestMapping("/bookings")
public class BookingController {

	private final BookingService bookingService;

	public BookingController(BookingService bookingService) {
		this.bookingService = bookingService;
	}

    @Operation(
        summary = "Tạo booking mới",
        requestBody = @io.swagger.v3.oas.annotations.parameters.RequestBody(
            required = true,
            content = @Content(
                mediaType = "application/json",
                examples = {
                    @ExampleObject(
                        name = "CreateBookingSample",
                        value = "{\n  \"tourId\": \"bbbbbbbb-bbbb-bbbb-bbbb-bbbbbbbbbbbb\",\n  \"departureDate\": \"2025-12-20\",\n  \"adultCount\": 2,\n  \"childCount\": 1,\n  \"paymentMethod\": \"COD\",\n  \"travelers\": [\n    { \"fullName\": \"Nguyen Van A\", \"type\": \"ADULT\" },\n    { \"fullName\": \"Tran Thi B\", \"type\": \"ADULT\" },\n    { \"fullName\": \"Be C\", \"type\": \"CHILD\" }\n  ]\n}"
                    )
                }
            )
        )
    )
    @PostMapping
	public ResponseEntity<ApiResponse<BookingResponse>> create(@Valid @RequestBody CreateBookingRequest request) {
		UUID customerId = SecurityUtils.getCurrentUserId();
		BookingResponse res = bookingService.create(customerId, request);
		return ResponseEntity.ok(ApiResponse.ok(res, "Tạo booking thành công"));
	}

    @Operation(summary = "Danh sách booking của tôi")
    @GetMapping("/me")
	public ResponseEntity<ApiResponse<Page<BookingResponse>>> myBookings(
			@RequestParam(name = "status", required = false) BookingStatus status,
			@RequestParam(name = "page", defaultValue = "0") int page,
			@RequestParam(name = "size", defaultValue = "10") int size
	) {
		UUID customerId = SecurityUtils.getCurrentUserId();
		Page<BookingResponse> res = bookingService.myBookings(customerId, status, page, size);
		return ResponseEntity.ok(ApiResponse.ok(res));
	}

    @Operation(
        summary = "Hủy booking",
        requestBody = @io.swagger.v3.oas.annotations.parameters.RequestBody(
            required = false,
            content = @Content(
                mediaType = "text/plain",
                examples = {
                    @ExampleObject(
                        name = "CancelReasonSample",
                        value = "Bận việc đột xuất"
                    )
                }
            )
        )
    )
    @PostMapping("/{id}/cancel")
	public ResponseEntity<ApiResponse<Void>> cancel(@PathVariable("id") UUID bookingId, @RequestBody(required = false) String reason) {
		UUID customerId = SecurityUtils.getCurrentUserId();
		bookingService.cancel(customerId, bookingId, reason);
		return ResponseEntity.ok(ApiResponse.ok(null, "Hủy booking thành công"));
	}
}


