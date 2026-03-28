package com.booking.bookingtourbe.mapper;

import com.booking.bookingtourbe.domain.tour.Tour;
import com.booking.bookingtourbe.domain.tour.TourImage;
import com.booking.bookingtourbe.dto.provider.ProviderTourCreateRequest;
import com.booking.bookingtourbe.dto.provider.ProviderTourResponse;
import com.booking.bookingtourbe.dto.provider.ProviderTourUpdateRequest;
import java.util.List;
import java.util.stream.Collectors;
import org.mapstruct.BeanMapping;
import org.mapstruct.Mapper;
import org.mapstruct.Mapping;
import org.mapstruct.MappingTarget;
import org.mapstruct.NullValuePropertyMappingStrategy;
import java.util.Collections;

@Mapper(componentModel = "spring")
public interface ProviderTourMapper {

    @Mapping(target = "tourId", ignore = true)
    @Mapping(target = "provider", ignore = true)
    @Mapping(target = "category", ignore = true)
    @Mapping(target = "images", ignore = true)
    @Mapping(target = "ratingAverage", expression = "java(java.math.BigDecimal.ZERO)")
    @Mapping(target = "favorites", ignore = true)
    com.booking.bookingtourbe.domain.tour.Tour toEntity(ProviderTourCreateRequest req);

    @BeanMapping(nullValuePropertyMappingStrategy = NullValuePropertyMappingStrategy.IGNORE)
    void updateEntity(ProviderTourUpdateRequest req, @MappingTarget Tour entity);

    @Mapping(target = "tourId", source = "tourId")
    @Mapping(target = "categoryId", source = "category.categoryId")
    @Mapping(target = "categoryName", source = "category.name")
    @Mapping(target = "images", expression = "java(toUrls(entity.getImages()))")
    ProviderTourResponse toResponse(Tour entity);

    default List<String> toUrls(List<TourImage> images) {
        if (images == null) return Collections.emptyList();
        return images.stream().map(TourImage::getImageUrl).collect(Collectors.toList());
    }
}


