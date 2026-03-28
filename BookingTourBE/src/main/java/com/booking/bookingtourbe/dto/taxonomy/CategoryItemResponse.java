package com.booking.bookingtourbe.dto.taxonomy;

import io.swagger.v3.oas.annotations.media.Schema;
import java.util.UUID;
import lombok.Builder;
import lombok.Getter;

@Getter
@Builder
@Schema(name = "CategoryItemResponse", description = "Danh mục categories")
public class CategoryItemResponse {
    private final UUID categoryId;
    private final String name;
    private final String iconUrl;
}


