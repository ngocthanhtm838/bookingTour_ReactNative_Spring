package com.booking.bookingtourbe.service.admin;

import com.booking.bookingtourbe.domain.enums.TourStatus;
import com.booking.bookingtourbe.domain.tour.Tour;
import com.booking.bookingtourbe.dto.admin.AdminTourItemResponse;
import com.booking.bookingtourbe.dto.admin.AdminTourDetailResponse;
import com.booking.bookingtourbe.domain.tour.TourImage;
import com.booking.bookingtourbe.repository.tour.TourRepository;
import com.booking.bookingtourbe.repository.tour.TourSpecifications;
import java.math.BigDecimal;
import java.util.UUID;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Pageable;
import org.springframework.data.domain.Sort;
import org.springframework.data.jpa.domain.Specification;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
public class AdminTourService {

    private final TourRepository tourRepository;

    public AdminTourService(TourRepository tourRepository) {
        this.tourRepository = tourRepository;
    }

    @Transactional(readOnly = true)
    public Page<AdminTourItemResponse> search(String keyword, UUID categoryId, UUID providerId, TourStatus status,
                                              BigDecimal minPrice, BigDecimal maxPrice,
                                              int page, int size, String sortBy, String direction) {
        Specification<Tour> spec = Specification.where(TourSpecifications.status(status))
            .and(TourSpecifications.category(categoryId))
            .and(TourSpecifications.provider(providerId))
            .and(TourSpecifications.nameContains(keyword))
            .and(TourSpecifications.priceAdultBetween(minPrice, maxPrice));

        Sort sort = Sort.by((direction != null && direction.equalsIgnoreCase("desc")) ? Sort.Direction.DESC : Sort.Direction.ASC,
                (sortBy != null && !sortBy.isBlank()) ? sortBy : "createdAt");
        Pageable pageable = PageRequest.of(Math.max(0, page), Math.max(1, size), sort);
        return tourRepository.findAll(spec, pageable).map(t -> {
            java.util.List<String> imgs = t.getImages() == null ? java.util.Collections.emptyList() :
                t.getImages().stream().map(com.booking.bookingtourbe.domain.tour.TourImage::getImageUrl).toList();
            return AdminTourItemResponse.builder()
                .tourId(t.getTourId())
                .name(t.getName())
                .categoryId(t.getCategory() != null ? t.getCategory().getCategoryId() : null)
                .categoryName(t.getCategory() != null ? t.getCategory().getName() : null)
                .providerName(t.getProvider() != null ? t.getProvider().getCompanyName() : null)
                .priceAdult(t.getPriceAdult())
                .status(t.getStatus())
                .createdAt(t.getCreatedAt())
                .images(imgs)
                .build();
        });
    }

    @Transactional
    public void changeStatus(UUID tourId, TourStatus status) {
        Tour t = tourRepository.findById(tourId)
            .orElseThrow(() -> new com.booking.bookingtourbe.exception.BusinessException(com.booking.bookingtourbe.exception.ErrorCode.RESOURCE_NOT_FOUND, "Không tìm thấy tour"));
        t.setStatus(status);
        tourRepository.save(t);
    }

    @Transactional(readOnly = true)
    public AdminTourDetailResponse getDetail(UUID tourId) {
        Tour t = tourRepository.findById(tourId)
            .orElseThrow(() -> new com.booking.bookingtourbe.exception.BusinessException(com.booking.bookingtourbe.exception.ErrorCode.RESOURCE_NOT_FOUND, "Không tìm thấy tour"));
        java.util.List<String> imgs = t.getImages() == null ? java.util.Collections.emptyList() :
            t.getImages().stream().map(TourImage::getImageUrl).toList();
        return AdminTourDetailResponse.builder()
            .tourId(t.getTourId())
            .categoryId(t.getCategory() != null ? t.getCategory().getCategoryId() : null)
            .categoryName(t.getCategory() != null ? t.getCategory().getName() : null)
            .providerId(t.getProvider() != null ? t.getProvider().getProviderId() : null)
            .providerName(t.getProvider() != null ? t.getProvider().getCompanyName() : null)
            .name(t.getName())
            .description(t.getDescription())
            .priceAdult(t.getPriceAdult())
            .priceChild(t.getPriceChild())
            .durationDays(t.getDurationDays())
            .departurePlace(t.getDeparturePlace())
            .status(t.getStatus())
            .ratingAverage(t.getRatingAverage())
            .images(imgs)
            .build();
    }
}


