package com.booking.bookingtourbe.dto.payment;

import com.booking.bookingtourbe.domain.enums.PaymentStatus;
import java.math.BigDecimal;
import java.time.Instant;
import java.util.UUID;
import lombok.Getter;
import lombok.Setter;

@Getter
@Setter
public class PaymentResponse {
    private UUID paymentId;
    private UUID bookingId;
    private BigDecimal amount;
    private String transactionId;
    private PaymentStatus status;
    private Instant paymentDate;
}


