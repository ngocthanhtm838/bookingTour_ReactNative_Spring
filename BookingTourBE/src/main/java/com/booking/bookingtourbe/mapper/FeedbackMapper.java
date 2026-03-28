package com.booking.bookingtourbe.mapper;

import com.booking.bookingtourbe.domain.social.Feedback;
import com.booking.bookingtourbe.dto.social.FeedbackResponse;
import org.mapstruct.Mapper;
import org.mapstruct.Mapping;
import org.mapstruct.ReportingPolicy;

@Mapper(componentModel = "spring", unmappedTargetPolicy = ReportingPolicy.IGNORE)
public interface FeedbackMapper {

    @Mapping(target = "feedbackId", source = "feedbackId")
    @Mapping(target = "tourId", source = "tour.tourId")
    @Mapping(target = "customerId", source = "customer.userId")
    @Mapping(target = "customerName", source = "customer.fullName")
    @Mapping(target = "rating", source = "rating")
    @Mapping(target = "comment", source = "comment")
    @Mapping(target = "createdAt", source = "createdAt")
    FeedbackResponse toResponse(Feedback feedback);
}


