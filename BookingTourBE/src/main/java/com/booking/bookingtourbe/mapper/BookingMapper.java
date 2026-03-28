package com.booking.bookingtourbe.mapper;

import com.booking.bookingtourbe.domain.booking.Booking;
import com.booking.bookingtourbe.domain.booking.BookingTraveler;
import com.booking.bookingtourbe.dto.booking.BookingResponse;
import com.booking.bookingtourbe.dto.booking.BookingTravelerDto;
import java.util.List;
import org.mapstruct.Mapper;
import org.mapstruct.Mapping;

@Mapper(componentModel = "spring", unmappedTargetPolicy = org.mapstruct.ReportingPolicy.IGNORE)
public interface BookingMapper {

	@Mapping(target = "bookingId", source = "bookingId")
	@Mapping(target = "tourId", source = "tour.tourId")
	@Mapping(target = "tourName", source = "tour.name")
	BookingResponse toResponse(Booking booking);

	List<BookingTraveler> toTravelerEntities(List<BookingTravelerDto> dtos);
}


