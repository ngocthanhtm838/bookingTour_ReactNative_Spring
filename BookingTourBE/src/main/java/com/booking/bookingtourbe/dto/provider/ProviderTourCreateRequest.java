package com.booking.bookingtourbe.dto.provider;

import com.booking.bookingtourbe.domain.enums.TourStatus;
import io.swagger.v3.oas.annotations.media.Schema;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Positive;
import java.math.BigDecimal;
import java.util.UUID;
import lombok.Getter;
import lombok.Setter;

@Getter
@Setter
@Schema(name = "ProviderTourCreateRequest", description = "Tạo tour mới (Provider)")
public class ProviderTourCreateRequest {
    @NotNull(message = "Danh mục không được để trống")
    private UUID categoryId;

    @NotBlank(message = "Tên tour không được để trống")
    private String name;

    @NotBlank(message = "Mô tả không được để trống")
    private String description;

    @NotNull(message = "Giá người lớn không được để trống")
    @Positive(message = "Giá phải > 0")
    private BigDecimal priceAdult;

    private BigDecimal priceChild;

    @NotNull(message = "Số ngày không được để trống")
    @Positive
    private Integer durationDays;

    @NotBlank(message = "Nơi khởi hành không được để trống")
    private String departurePlace;

    private TourStatus status = TourStatus.ACTIVE;
}


