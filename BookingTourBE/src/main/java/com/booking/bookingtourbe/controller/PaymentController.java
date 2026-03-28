package com.booking.bookingtourbe.controller;

import com.booking.bookingtourbe.common.ApiResponse;
import com.booking.bookingtourbe.dto.payment.CreditCardPaymentRequest;
import com.booking.bookingtourbe.dto.payment.PaymentResponse;
import com.booking.bookingtourbe.service.payment.PaymentService;
import com.booking.bookingtourbe.util.SecurityUtils;
import jakarta.validation.Valid;
import java.util.UUID;
import io.swagger.v3.oas.annotations.Operation;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/payment")
public class PaymentController {

    private final PaymentService paymentService;

    public PaymentController(PaymentService paymentService) {
        this.paymentService = paymentService;
    }

    @Operation(summary = "Thanh toán bằng thẻ (demo)")
    @PostMapping("/credit-card")
    public ResponseEntity<ApiResponse<PaymentResponse>> payByCreditCard(@Valid @RequestBody CreditCardPaymentRequest request) {
        UUID customerId = SecurityUtils.getCurrentUserId();
        PaymentResponse res = paymentService.payByCreditCard(customerId, request);
        return ResponseEntity.ok(ApiResponse.ok(res, "Thanh toán thành công"));
    }
}


