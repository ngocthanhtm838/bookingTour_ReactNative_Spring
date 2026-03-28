package com.booking.bookingtourbe.service.provider;

import com.booking.bookingtourbe.domain.provider.ProviderCompany;
import com.booking.bookingtourbe.dto.provider.ProviderCompanyResponse;
import com.booking.bookingtourbe.dto.provider.UpdateProviderCompanyRequest;
import com.booking.bookingtourbe.exception.BusinessException;
import com.booking.bookingtourbe.exception.ErrorCode;
import com.booking.bookingtourbe.mapper.ProviderCompanyMapper;
import com.booking.bookingtourbe.repository.provider.ProviderCompanyRepository;
import com.booking.bookingtourbe.repository.user.UserRepository;
import java.util.UUID;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.multipart.MultipartFile;
import com.booking.bookingtourbe.service.file.CloudinaryService;

@Service
public class ProviderCompanyService {

    private final ProviderCompanyRepository providerCompanyRepository;
    private final UserRepository userRepository;
    private final ProviderCompanyMapper providerCompanyMapper;
    private final CloudinaryService cloudinaryService;

    public ProviderCompanyService(ProviderCompanyRepository providerCompanyRepository, UserRepository userRepository, ProviderCompanyMapper providerCompanyMapper, CloudinaryService cloudinaryService) {
        this.providerCompanyRepository = providerCompanyRepository;
        this.userRepository = userRepository;
        this.providerCompanyMapper = providerCompanyMapper;
        this.cloudinaryService = cloudinaryService;
    }

    @Transactional(readOnly = true)
    public ProviderCompanyResponse getMyCompany(UUID providerId) {
        ProviderCompany pc = providerCompanyRepository.findById(providerId)
            .orElseThrow(() -> new BusinessException(ErrorCode.RESOURCE_NOT_FOUND, "Không tìm thấy thông tin công ty"));
        return providerCompanyMapper.toResponse(pc);
    }

    @Transactional
    public ProviderCompanyResponse upsertMyCompany(UUID providerId, UpdateProviderCompanyRequest request) {
        ProviderCompany entity = providerCompanyRepository.findById(providerId).orElseGet(() -> {
            // Kiểm tra user tồn tại
            var user = userRepository.findById(providerId)
                .orElseThrow(() -> new BusinessException(ErrorCode.USER_NOT_FOUND, "Không tìm thấy user"));
            ProviderCompany pc = new ProviderCompany();
            pc.setProviderId(providerId);
            pc.setUser(user);
            if (request != null) {
                if (request.getCompanyName() != null) pc.setCompanyName(request.getCompanyName());
                if (request.getCompanyLogoUrl() != null) pc.setCompanyLogoUrl(request.getCompanyLogoUrl());
                if (request.getBankName() != null) pc.setBankName(request.getBankName());
                if (request.getBankAccountNumber() != null) pc.setBankAccountNumber(request.getBankAccountNumber());
            }
            return pc;
        });

        if (entity.getUser() == null) {
            entity.setUser(userRepository.findById(providerId).orElse(null));
        }
        if (request != null) {
            providerCompanyMapper.updateEntity(request, entity);
        }
        entity = providerCompanyRepository.save(entity);
        return providerCompanyMapper.toResponse(entity);
    }

    @Transactional
    public ProviderCompanyResponse upsertMyCompanyWithLogo(UUID providerId, UpdateProviderCompanyRequest request, MultipartFile logo) {
        if (logo != null && !logo.isEmpty()) {
            String url = cloudinaryService.uploadImage(logo, "provider-logos");
            request.setCompanyLogoUrl(url);
        }
        return upsertMyCompany(providerId, request);
    }
}


