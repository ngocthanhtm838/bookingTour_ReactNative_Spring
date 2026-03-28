package com.booking.bookingtourbe.dto.taxonomy;

import io.swagger.v3.oas.annotations.media.Schema;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;
import lombok.Getter;
import lombok.Setter;

@Getter
@Setter
@Schema(name = "CategoryUpsertRequest", description = "Tạo/Cập nhật danh mục (Admin)")
public class CategoryUpsertRequest {

    @NotBlank(message = "Tên danh mục không được để trống")
    @Size(max = 100, message = "Tên tối đa 100 ký tự")
    private String name;

    @Size(max = 255, message = "Icon URL tối đa 255 ký tự")
    private String iconUrl; // sẽ được set từ Cloudinary nếu có upload file
}


