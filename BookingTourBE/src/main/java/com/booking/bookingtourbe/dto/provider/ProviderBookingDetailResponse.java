package com.booking.bookingtourbe.dto.provider;

import com.booking.bookingtourbe.domain.enums.BookingStatus;
import com.booking.bookingtourbe.domain.enums.PaymentMethod;
import com.booking.bookingtourbe.dto.booking.BookingTravelerDto;
import io.swagger.v3.oas.annotations.media.Schema;
import java.math.BigDecimal;
import java.time.LocalDate;
import java.util.List;
import java.util.UUID;
import lombok.Builder;
import lombok.Getter;

@Getter
@Builder
@Schema(name = "ProviderBookingDetailResponse", description = "Chi tiết booking cho Provider")
public class ProviderBookingDetailResponse {
    private final UUID bookingId;
    private final UUID tourId;
    private final String tourName;
    private final LocalDate departureDate;
    private final int adultCount;
    private final int childCount;
    private final BigDecimal totalAmount;
    private final PaymentMethod paymentMethod;
    private final BookingStatus bookingStatus;
    private final String customerName;
    private final String customerEmail;
    private final String customerPhone;
    private final List<BookingTravelerDto> travelers;
}


