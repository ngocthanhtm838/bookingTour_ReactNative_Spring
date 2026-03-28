package com.booking.bookingtourbe.dto.provider;

import io.swagger.v3.oas.annotations.media.Schema;
import java.math.BigDecimal;
import java.time.LocalDate;
import lombok.Builder;
import lombok.Getter;

@Getter
@Builder
@Schema(name = "RevenueTimeseriesItem", description = "Dòng thời gian doanh thu")
public class RevenueTimeseriesItem {
    private final LocalDate date;
    private final long bookingCount;
    private final BigDecimal revenue;
}


