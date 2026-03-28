package com.booking.bookingtourbe.dto.provider;

import io.swagger.v3.oas.annotations.media.Schema;
import java.math.BigDecimal;
import java.util.UUID;
import lombok.Builder;
import lombok.Getter;

@Getter
@Builder
@Schema(name = "TourRevenueItemResponse", description = "Doanh thu theo tour")
public class TourRevenueItemResponse {
    private final UUID tourId;
    private final String tourName;
    private final long bookingCount;
    private final BigDecimal revenue;
}


