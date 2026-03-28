package com.booking.bookingtourbe.dto.social;

import io.swagger.v3.oas.annotations.media.Schema;
import java.time.Instant;
import java.util.UUID;
import lombok.Builder;
import lombok.Getter;

@Getter
@Builder
@Schema(name = "FeedbackResponse", description = "Thông tin đánh giá tour")
public class FeedbackResponse {

    @Schema(description = "UUID feedback", example = "aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaaaa")
    private final UUID feedbackId;

    @Schema(description = "UUID tour", example = "bbbbbbbb-bbbb-bbbb-bbbb-bbbbbbbbbbbb")
    private final UUID tourId;

    @Schema(description = "UUID người đánh giá", example = "cccccccc-cccc-cccc-cccc-cccccccccccc")
    private final UUID customerId;

    @Schema(description = "Tên người đánh giá", example = "Nguyen Van A")
    private final String customerName;

    @Schema(description = "Số sao đánh giá", example = "5")
    private final int rating;

    @Schema(description = "Bình luận")
    private final String comment;

    @Schema(description = "Thời điểm tạo")
    private final Instant createdAt;
}


