package com.booking.bookingtourbe.mapper;

import com.booking.bookingtourbe.domain.booking.Booking;
import com.booking.bookingtourbe.dto.provider.ProviderBookingItemResponse;
import com.booking.bookingtourbe.dto.provider.ProviderBookingDetailResponse;
import org.mapstruct.Mapper;
import org.mapstruct.Mapping;
import org.mapstruct.ReportingPolicy;

@Mapper(componentModel = "spring", unmappedTargetPolicy = ReportingPolicy.IGNORE)
public interface ProviderBookingMapper {

    @Mapping(target = "bookingId", source = "bookingId")
    @Mapping(target = "tourId", source = "tour.tourId")
    @Mapping(target = "tourName", source = "tour.name")
    @Mapping(target = "customerName", source = "customer.fullName")
    ProviderBookingItemResponse toItem(Booking booking);

    @Mapping(target = "bookingId", source = "bookingId")
    @Mapping(target = "tourId", source = "tour.tourId")
    @Mapping(target = "tourName", source = "tour.name")
    @Mapping(target = "customerName", source = "customer.fullName")
    @Mapping(target = "customerEmail", source = "customer.email")
    @Mapping(target = "customerPhone", source = "customer.phoneNumber")
    ProviderBookingDetailResponse toDetail(Booking booking);
}


