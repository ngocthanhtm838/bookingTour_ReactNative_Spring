package com.booking.bookingtourbe.dto.provider;

import io.swagger.v3.oas.annotations.media.Schema;
import java.math.BigDecimal;
import java.util.Map;
import java.util.List;
import lombok.Builder;
import lombok.Getter;

@Getter
@Builder
@Schema(name = "RevenueSummaryResponse", description = "Tổng quan doanh thu theo khoảng thời gian")
public class RevenueSummaryResponse {
    private final BigDecimal totalRevenue;
    private final Map<String, Long> bookingCountsByStatus;
    private final List<TourRevenueItemResponse> topTours;
}


