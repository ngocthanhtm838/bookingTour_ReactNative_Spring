package com.booking.bookingtourbe.mapper;

import com.booking.bookingtourbe.domain.tour.Tour;
import com.booking.bookingtourbe.domain.tour.TourImage;
import com.booking.bookingtourbe.dto.tour.TourDetailDto;
import com.booking.bookingtourbe.dto.tour.TourItemDto;
import java.util.List;
import java.util.stream.Collectors;
import java.util.Collections;
import org.mapstruct.Mapper;
import org.mapstruct.Mapping;

@Mapper(componentModel = "spring")
public interface TourMapper {

    @Mapping(target = "tourId", source = "tourId")
    @Mapping(target = "images", expression = "java(toUrls(entity.getImages()))")
    @Mapping(target = "isFavorites", source = "favorites")
    TourItemDto toItemDto(Tour entity);

    @Mapping(target = "tourId", source = "tourId")
    @Mapping(target = "categoryName", source = "category.name")
    @Mapping(target = "providerName", source = "provider.companyName")
    @Mapping(target = "images", expression = "java(toUrls(entity.getImages()))")
    @Mapping(target = "isFavorites", source = "favorites")
    TourDetailDto toDetailDto(Tour entity);

	default List<String> toUrls(List<TourImage> images) {
		if (images == null) return Collections.emptyList();
		return images.stream().map(TourImage::getImageUrl).collect(Collectors.toList());
	}
}


