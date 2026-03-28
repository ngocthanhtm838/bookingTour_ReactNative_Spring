package com.booking.bookingtourbe.dto.admin;

import com.booking.bookingtourbe.domain.enums.TourStatus;
import io.swagger.v3.oas.annotations.media.Schema;
import java.math.BigDecimal;
import java.time.Instant;
import java.util.UUID;
import java.util.List;
import lombok.Builder;
import lombok.Getter;

@Getter
@Builder
@Schema(name = "AdminTourItemResponse", description = "Tour cho Admin")
public class AdminTourItemResponse {
    private final UUID tourId;
    private final String name;
    private final UUID categoryId;
    private final String categoryName;
    private final String providerName;
    private final BigDecimal priceAdult;
    private final TourStatus status;
    private final Instant createdAt;
    private final List<String> images;
}


