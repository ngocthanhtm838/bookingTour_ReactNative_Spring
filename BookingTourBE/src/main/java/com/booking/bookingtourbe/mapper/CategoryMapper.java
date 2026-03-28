package com.booking.bookingtourbe.mapper;

import com.booking.bookingtourbe.domain.taxonomy.Category;
import com.booking.bookingtourbe.dto.taxonomy.CategoryItemResponse;
import org.mapstruct.Mapper;
import org.mapstruct.Mapping;
import org.mapstruct.ReportingPolicy;

@Mapper(componentModel = "spring", unmappedTargetPolicy = ReportingPolicy.IGNORE)
public interface CategoryMapper {
    @Mapping(target = "categoryId", source = "categoryId")
    CategoryItemResponse toItem(Category entity);
}


