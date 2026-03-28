package com.booking.bookingtourbe.service.provider;

import com.booking.bookingtourbe.domain.enums.TourStatus;
import com.booking.bookingtourbe.domain.provider.ProviderCompany;
import com.booking.bookingtourbe.domain.tour.Tour;
import com.booking.bookingtourbe.domain.tour.TourImage;
import com.booking.bookingtourbe.dto.provider.ProviderTourCreateRequest;
import com.booking.bookingtourbe.dto.provider.ProviderTourResponse;
import com.booking.bookingtourbe.dto.provider.ProviderTourUpdateRequest;
import com.booking.bookingtourbe.exception.BusinessException;
import com.booking.bookingtourbe.exception.ErrorCode;
import com.booking.bookingtourbe.mapper.ProviderTourMapper;
import com.booking.bookingtourbe.repository.provider.ProviderCompanyRepository;
import com.booking.bookingtourbe.repository.taxonomy.CategoryRepository;
import com.booking.bookingtourbe.repository.tour.TourRepository;
import com.booking.bookingtourbe.repository.tour.TourImageRepository;
import com.booking.bookingtourbe.service.file.CloudinaryService;
import java.util.List;
import java.util.UUID;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Pageable;
import org.springframework.data.domain.Sort;
import org.springframework.data.jpa.domain.Specification;
import java.math.BigDecimal;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.multipart.MultipartFile;

@Service
public class ProviderTourService {

    private final TourRepository tourRepository;
    private final ProviderCompanyRepository providerCompanyRepository;
    private final CategoryRepository categoryRepository;
    private final ProviderTourMapper providerTourMapper;
    private final CloudinaryService cloudinaryService;
    private final TourImageRepository tourImageRepository;

    public ProviderTourService(TourRepository tourRepository, ProviderCompanyRepository providerCompanyRepository, CategoryRepository categoryRepository, ProviderTourMapper providerTourMapper, CloudinaryService cloudinaryService, TourImageRepository tourImageRepository) {
        this.tourRepository = tourRepository;
        this.providerCompanyRepository = providerCompanyRepository;
        this.categoryRepository = categoryRepository;
        this.providerTourMapper = providerTourMapper;
        this.cloudinaryService = cloudinaryService;
        this.tourImageRepository = tourImageRepository;
    }

    @Transactional(readOnly = true)
    public Page<ProviderTourResponse> listMyTours(UUID providerId,
            String keyword, UUID categoryId, TourStatus status,
            BigDecimal minPrice, BigDecimal maxPrice,
            int page, int size, String sortBy, String direction) {
        Specification<Tour> spec = Specification
            .where(com.booking.bookingtourbe.repository.tour.TourSpecifications.provider(providerId))
            .and(com.booking.bookingtourbe.repository.tour.TourSpecifications.status(status))
            .and(com.booking.bookingtourbe.repository.tour.TourSpecifications.category(categoryId))
            .and(com.booking.bookingtourbe.repository.tour.TourSpecifications.nameContains(keyword))
            .and(com.booking.bookingtourbe.repository.tour.TourSpecifications.priceAdultBetween(minPrice, maxPrice));

        Sort sort = Sort.by((direction != null && direction.equalsIgnoreCase("desc")) ? Sort.Direction.DESC : Sort.Direction.ASC,
                (sortBy != null && !sortBy.isBlank()) ? sortBy : "createdAt");
        Pageable pageable = PageRequest.of(Math.max(0, page), Math.max(1, size), sort);
        return tourRepository.findAll(spec, pageable).map(providerTourMapper::toResponse);
    }

    @Transactional
    public ProviderTourResponse create(UUID providerId, ProviderTourCreateRequest request, List<MultipartFile> images) {
        ProviderCompany company = providerCompanyRepository.findById(providerId)
            .orElseThrow(() -> new BusinessException(ErrorCode.ACCESS_DENIED, "Provider chưa có thông tin công ty"));
        if (request.getCategoryId() == null || !categoryRepository.existsById(request.getCategoryId())) {
            throw new BusinessException(ErrorCode.VALIDATION_FAILED, "Danh mục không hợp lệ");
        }
        Tour entity = providerTourMapper.toEntity(request);
        entity.setProvider(company);
        entity.setCategory(categoryRepository.findById(request.getCategoryId()).orElse(null));
        entity = tourRepository.save(entity);

        if (images != null) {
            for (MultipartFile file : images) {
                if (file != null && !file.isEmpty()) {
                    String url = cloudinaryService.uploadImage(file, "tour-images");
                    TourImage img = new TourImage();
                    img.setTour(entity);
                    img.setImageUrl(url);
                    tourImageRepository.save(img);
                }
            }
        }


        entity.setImages(tourImageRepository.findByTour_TourId(entity.getTourId()));

        return providerTourMapper.toResponse(entity);
    }

    @Transactional
    public ProviderTourResponse update(UUID providerId, UUID tourId, ProviderTourUpdateRequest request, List<MultipartFile> newImages) {
        Tour entity = tourRepository.findById(tourId)
            .orElseThrow(() -> new BusinessException(ErrorCode.RESOURCE_NOT_FOUND, "Không tìm thấy tour"));
        if (entity.getProvider() == null || !providerId.equals(entity.getProvider().getProviderId())) {
            throw new BusinessException(ErrorCode.ACCESS_DENIED, "Bạn không sở hữu tour này");
        }
        providerTourMapper.updateEntity(request, entity);
        if (request.getCategoryId() != null) {
            entity.setCategory(categoryRepository.findById(request.getCategoryId()).orElse(entity.getCategory()));
        }

        if (newImages != null && !newImages.isEmpty()) {
            for (MultipartFile file : newImages) {
                if (file != null && !file.isEmpty()) {
                    String url = cloudinaryService.uploadImage(file, "tour-images");
                    TourImage img = new TourImage();
                    img.setTour(entity);
                    img.setImageUrl(url);
                    tourImageRepository.save(img);
                }
            }
        }
        entity.setImages(tourImageRepository.findByTour_TourId(entity.getTourId()));
        return providerTourMapper.toResponse(entity);
    }

    @Transactional
    public void changeStatus(UUID providerId, UUID tourId, TourStatus status) {
        Tour entity = tourRepository.findById(tourId)
            .orElseThrow(() -> new BusinessException(ErrorCode.RESOURCE_NOT_FOUND, "Không tìm thấy tour"));
        if (entity.getProvider() == null || !providerId.equals(entity.getProvider().getProviderId())) {
            throw new BusinessException(ErrorCode.ACCESS_DENIED, "Bạn không sở hữu tour này");
        }
        entity.setStatus(status);
        tourRepository.save(entity);
    }

    @Transactional
    public void delete(UUID providerId, UUID tourId) {
        Tour entity = tourRepository.findById(tourId)
            .orElseThrow(() -> new BusinessException(ErrorCode.RESOURCE_NOT_FOUND, "Không tìm thấy tour"));
        if (entity.getProvider() == null || !providerId.equals(entity.getProvider().getProviderId())) {
            throw new BusinessException(ErrorCode.ACCESS_DENIED, "Bạn không sở hữu tour này");
        }
        tourRepository.delete(entity);
    }

    @Transactional(readOnly = true)
    public ProviderTourResponse getDetail(UUID providerId, UUID tourId) {
        Tour entity = tourRepository.findById(tourId)
            .orElseThrow(() -> new BusinessException(ErrorCode.RESOURCE_NOT_FOUND, "Không tìm thấy tour"));
        if (entity.getProvider() == null || !providerId.equals(entity.getProvider().getProviderId())) {
            throw new BusinessException(ErrorCode.ACCESS_DENIED, "Bạn không sở hữu tour này");
        }
        entity.setImages(tourImageRepository.findByTour_TourId(entity.getTourId()));
        return providerTourMapper.toResponse(entity);
    }
}


