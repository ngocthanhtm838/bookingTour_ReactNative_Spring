package com.booking.bookingtourbe.dto.booking;

import com.booking.bookingtourbe.domain.enums.BookingStatus;
import com.booking.bookingtourbe.domain.enums.PaymentMethod;
import io.swagger.v3.oas.annotations.media.Schema;
import java.math.BigDecimal;
import java.time.LocalDate;
import java.util.UUID;
import lombok.Builder;
import lombok.Getter;

@Getter
@Builder
@Schema(name = "BookingResponse", description = "Thông tin booking")
public class BookingResponse {
	@Schema(description = "UUID booking", example = "f0f0f0f0-f0f0-4f0f-a0a0-000000000001")
	private final UUID bookingId;

	@Schema(description = "UUID tour", example = "bbbbbbbb-bbbb-bbbb-bbbb-bbbbbbbbbbbb")
	private final UUID tourId;

	@Schema(description = "Tên tour", example = "Phú Quốc 3N2Đ")
	private final String tourName;

	@Schema(description = "Ngày khởi hành", example = "2025-12-20")
	private final LocalDate departureDate;

	@Schema(description = "Số người lớn", example = "2")
	private final int adultCount;

	@Schema(description = "Số trẻ em", example = "1")
	private final int childCount;

	@Schema(description = "Tổng tiền", example = "13290000")
	private final BigDecimal totalAmount;

	@Schema(description = "Phương thức thanh toán", example = "COD")
	private final PaymentMethod paymentMethod;

	@Schema(description = "Trạng thái booking", example = "PENDING")
	private final BookingStatus bookingStatus;
}


