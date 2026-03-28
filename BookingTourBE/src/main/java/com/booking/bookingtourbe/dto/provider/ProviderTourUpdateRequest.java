package com.booking.bookingtourbe.dto.provider;

import com.booking.bookingtourbe.domain.enums.TourStatus;
import io.swagger.v3.oas.annotations.media.Schema;
import jakarta.validation.constraints.Positive;
import java.math.BigDecimal;
import java.util.UUID;
import lombok.Getter;
import lombok.Setter;

@Getter
@Setter
@Schema(name = "ProviderTourUpdateRequest", description = "Cập nhật tour (Provider)")
public class ProviderTourUpdateRequest {
    private UUID categoryId;
    private String name;
    private String description;
    private BigDecimal priceAdult;
    private BigDecimal priceChild;
    @Positive
    private Integer durationDays;
    private String departurePlace;
    private TourStatus status;
}


