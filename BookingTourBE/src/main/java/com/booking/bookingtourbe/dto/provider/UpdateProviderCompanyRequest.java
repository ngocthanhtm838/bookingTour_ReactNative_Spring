package com.booking.bookingtourbe.dto.provider;

import io.swagger.v3.oas.annotations.media.Schema;
import jakarta.validation.constraints.Size;
import lombok.Getter;
import lombok.Setter;

@Getter
@Setter
@Schema(name = "UpdateProviderCompanyRequest", description = "Cập nhật thông tin công ty nhà cung cấp")
public class UpdateProviderCompanyRequest {

    @Size(max = 100, message = "Tên công ty tối đa 100 ký tự")
    private String companyName;

    @Size(max = 255, message = "Logo URL tối đa 255 ký tự")
    private String companyLogoUrl;

    @Size(max = 50, message = "Tên ngân hàng tối đa 50 ký tự")
    private String bankName;

    @Size(max = 20, message = "Số tài khoản tối đa 20 ký tự")
    private String bankAccountNumber;
}


