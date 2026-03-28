package com.booking.bookingtourbe.dto.tour;

import com.fasterxml.jackson.annotation.JsonProperty;
import io.swagger.v3.oas.annotations.media.Schema;
import java.math.BigDecimal;
import java.util.List;
import java.util.UUID;
import lombok.Builder;
import lombok.Getter;

@Getter
@Builder
@Schema(name = "TourItemDto", description = "Thông tin tour hiển thị danh sách")
public class TourItemDto {
	@Schema(description = "UUID tour", example = "bbbbbbbb-bbbb-bbbb-bbbb-bbbbbbbbbbbb")
	private final UUID tourId;

	@Schema(description = "Tên tour", example = "Phú Quốc 3N2Đ")
	private final String name;

	@Schema(description = "Mô tả ngắn", example = "Tour nghỉ dưỡng biển đảo")
	private final String description;

	@Schema(description = "Giá người lớn", example = "5990000")
	private final BigDecimal priceAdult;

	@Schema(description = "Giá trẻ em", example = "3990000")
	private final BigDecimal priceChild;

	@Schema(description = "Số ngày", example = "3")
	private final Integer durationDays;

	@Schema(description = "Nơi khởi hành", example = "TP.HCM")
	private final String departurePlace;

	@Schema(description = "Ảnh tour", example = "[\"https://.../img1.jpg\", \"https://.../img2.jpg\"]")
	private final List<String> images;

	@Schema(description = "Đã yêu thích hay chưa", example = "false")
	@JsonProperty("isFavorites")
	private final boolean isFavorites;
}


