package com.booking.bookingtourbe.dto.provider;

import io.swagger.v3.oas.annotations.media.Schema;
import java.util.UUID;
import lombok.Builder;
import lombok.Getter;

@Getter
@Builder
@Schema(name = "ProviderCompanyResponse", description = "Thông tin công ty của nhà cung cấp")
public class ProviderCompanyResponse {
    @Schema(description = "UUID nhà cung cấp", example = "e493eb4c-0102-4269-a288-28434cd0cb1f")
    private final UUID providerId;

    @Schema(description = "Tên công ty", example = "Công ty Du lịch ABC")
    private final String companyName;

    @Schema(description = "Logo công ty")
    private final String companyLogoUrl;

    @Schema(description = "Ngân hàng")
    private final String bankName;

    @Schema(description = "Số tài khoản")
    private final String bankAccountNumber;
}


