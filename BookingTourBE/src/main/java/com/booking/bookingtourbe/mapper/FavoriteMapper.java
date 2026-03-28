package com.booking.bookingtourbe.mapper;

import com.booking.bookingtourbe.domain.social.Favorite;
import com.booking.bookingtourbe.dto.social.FavoriteResponse;
import com.booking.bookingtourbe.dto.tour.TourItemDto;
import org.mapstruct.Mapper;
import org.mapstruct.Mapping;
import org.mapstruct.ReportingPolicy;

@Mapper(componentModel = "spring", uses = {TourMapper.class}, unmappedTargetPolicy = ReportingPolicy.IGNORE)
public interface FavoriteMapper {

    @Mapping(target = "favoriteId", source = "favoriteId")
    @Mapping(target = "createdAt", source = "createdAt")
    @Mapping(target = "tour", source = "tour")
    FavoriteResponse toResponse(Favorite favorite);
}


