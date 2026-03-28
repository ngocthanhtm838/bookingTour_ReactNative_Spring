package com.booking.bookingtourbe.dto.social;

import com.booking.bookingtourbe.dto.tour.TourItemDto;
import io.swagger.v3.oas.annotations.media.Schema;
import java.time.Instant;
import java.util.UUID;
import lombok.Builder;
import lombok.Getter;

@Getter
@Builder
@Schema(name = "FavoriteResponse", description = "Thông tin mục yêu thích")
public class FavoriteResponse {
    @Schema(description = "UUID favorite", example = "ffffffff-ffff-ffff-ffff-ffffffffffff")
    private final UUID favoriteId;

    @Schema(description = "Thời điểm tạo", example = "2025-10-17T08:00:00Z")
    private final Instant createdAt;

    @Schema(description = "Thông tin tour")
    private final TourItemDto tour;
}


