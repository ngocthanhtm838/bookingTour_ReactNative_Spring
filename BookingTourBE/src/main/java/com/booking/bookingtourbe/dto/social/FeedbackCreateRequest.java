package com.booking.bookingtourbe.dto.social;

import io.swagger.v3.oas.annotations.media.Schema;
import jakarta.validation.constraints.Max;
import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.Size;
import lombok.Getter;
import lombok.Setter;

@Getter
@Setter
@Schema(name = "FeedbackCreateRequest", description = "Yêu cầu tạo/cập nhật đánh giá tour")
public class FeedbackCreateRequest {

    @Schema(description = "Số sao đánh giá", example = "5")
    @Min(1)
    @Max(5)
    private int rating;

    @Schema(description = "Bình luận kèm theo", example = "Tour rất tuyệt vời")
    @Size(max = 2000, message = "Bình luận tối đa 2000 ký tự")
    private String comment;
}


