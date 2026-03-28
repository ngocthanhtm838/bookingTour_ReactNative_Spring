package com.booking.bookingtourbe.mapper;

import com.booking.bookingtourbe.domain.provider.ProviderCompany;
import com.booking.bookingtourbe.dto.provider.ProviderCompanyResponse;
import com.booking.bookingtourbe.dto.provider.UpdateProviderCompanyRequest;
import org.mapstruct.BeanMapping;
import org.mapstruct.Mapper;
import org.mapstruct.Mapping;
import org.mapstruct.MappingTarget;
import org.mapstruct.NullValuePropertyMappingStrategy;
import org.mapstruct.ReportingPolicy;

@Mapper(componentModel = "spring", unmappedTargetPolicy = ReportingPolicy.IGNORE)
public interface ProviderCompanyMapper {

    @Mapping(target = "providerId", source = "providerId")
    ProviderCompanyResponse toResponse(ProviderCompany entity);

    @BeanMapping(nullValuePropertyMappingStrategy = NullValuePropertyMappingStrategy.IGNORE)
    void updateEntity(UpdateProviderCompanyRequest request, @MappingTarget ProviderCompany entity);
}


