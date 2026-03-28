package com.booking.bookingtourbe.dto.booking;

import com.booking.bookingtourbe.domain.enums.BookingTravelerType;
import java.time.LocalDate;
import lombok.Getter;
import lombok.Setter;

@Getter
@Setter
public class BookingTravelerDto {
	private String fullName;
	private LocalDate dateOfBirth;
	private BookingTravelerType type;
}


