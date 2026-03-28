package com.booking.bookingtourbe.dto.provider;

import com.booking.bookingtourbe.domain.enums.TourStatus;
import io.swagger.v3.oas.annotations.media.Schema;
import java.math.BigDecimal;
import java.util.List;
import java.util.UUID;
import lombok.Builder;
import lombok.Getter;

@Getter
@Builder
@Schema(name = "ProviderTourResponse", description = "Thông tin tour cho Provider")
public class ProviderTourResponse {
    private final UUID tourId;
    private final UUID categoryId;
    private final String categoryName;
    private final String name;
    private final String description;
    private final BigDecimal priceAdult;
    private final BigDecimal priceChild;
    private final Integer durationDays;
    private final String departurePlace;
    private final TourStatus status;
    private final List<String> images;
    private final java.math.BigDecimal ratingAverage;
}


