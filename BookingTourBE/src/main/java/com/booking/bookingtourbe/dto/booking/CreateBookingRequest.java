package com.booking.bookingtourbe.dto.booking;

import com.booking.bookingtourbe.domain.enums.PaymentMethod;
import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotNull;
import java.time.LocalDate;
import java.util.List;
import java.util.UUID;
import lombok.Getter;
import lombok.Setter;

@Getter
@Setter
public class CreateBookingRequest {

    @NotNull(message = "tourId không được để trống")
    private UUID tourId;

	@NotNull(message = "Ngày khởi hành không được để trống")
	private LocalDate departureDate;

	@Min(value = 1, message = "Số người lớn tối thiểu 1")
	private int adultCount;

	@Min(value = 0, message = "Số trẻ em không âm")
	private int childCount;

	@NotNull(message = "Phương thức thanh toán không được để trống")
	private PaymentMethod paymentMethod; // COD/VNPAY, hiện ưu tiên COD

	private List<BookingTravelerDto> travelers; // optional chi tiết hành khách


}


