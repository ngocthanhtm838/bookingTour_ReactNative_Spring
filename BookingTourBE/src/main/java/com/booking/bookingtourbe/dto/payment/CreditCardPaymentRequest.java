package com.booking.bookingtourbe.dto.payment;

import jakarta.validation.constraints.NotNull;
import java.math.BigDecimal;
import java.util.UUID;
import lombok.Getter;
import lombok.Setter;

@Getter
@Setter
public class CreditCardPaymentRequest {

    @NotNull
    private UUID bookingId;

    @NotNull
    private BigDecimal amount;

    // Trường card demo: cho phép nhập tự do, không kiểm tra thực
    private String cardHolderName;
    private String cardNumber;
    private String expiryMonth;
    private String expiryYear;
    private String cvv;
}


