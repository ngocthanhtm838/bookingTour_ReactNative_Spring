package com.booking.bookingtourbe.dto.admin;

import com.booking.bookingtourbe.domain.enums.TourStatus;
import io.swagger.v3.oas.annotations.media.Schema;
import java.math.BigDecimal;
import java.util.List;
import java.util.UUID;
import lombok.Builder;
import lombok.Getter;

@Getter
@Builder
@Schema(name = "AdminTourDetailResponse", description = "Chi tiết tour cho Admin")
public class AdminTourDetailResponse {
    private final UUID tourId;
    private final UUID categoryId;
    private final String categoryName;
    private final UUID providerId;
    private final String providerName;
    private final String name;
    private final String description;
    private final BigDecimal priceAdult;
    private final BigDecimal priceChild;
    private final Integer durationDays;
    private final String departurePlace;
    private final TourStatus status;
    private final java.math.BigDecimal ratingAverage;
    private final List<String> images;
}


