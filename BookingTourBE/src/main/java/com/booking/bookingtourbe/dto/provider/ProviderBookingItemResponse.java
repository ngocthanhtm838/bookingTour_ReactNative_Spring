package com.booking.bookingtourbe.dto.provider;

import com.booking.bookingtourbe.domain.enums.BookingStatus;
import io.swagger.v3.oas.annotations.media.Schema;
import java.math.BigDecimal;
import java.time.LocalDate;
import java.util.UUID;
import lombok.Builder;
import lombok.Getter;

@Getter
@Builder
@Schema(name = "ProviderBookingItemResponse", description = "Booking hiển thị cho Provider")
public class ProviderBookingItemResponse {
    private final UUID bookingId;
    private final UUID tourId;
    private final String tourName;
    private final LocalDate departureDate;
    private final int adultCount;
    private final int childCount;
    private final BigDecimal totalAmount;
    private final BookingStatus bookingStatus;
    private final String customerName;
}


