package com.booking.bookingtourbe.service.tour;

import com.booking.bookingtourbe.domain.enums.TourStatus;
import com.booking.bookingtourbe.domain.tour.Tour;
import com.booking.bookingtourbe.dto.tour.TourDetailDto;
import com.booking.bookingtourbe.dto.tour.TourItemDto;
import com.booking.bookingtourbe.exception.BusinessException;
import com.booking.bookingtourbe.exception.ErrorCode;
import com.booking.bookingtourbe.mapper.TourMapper;
import com.booking.bookingtourbe.repository.tour.TourRepository;
import com.booking.bookingtourbe.repository.tour.TourSpecifications;
import java.math.BigDecimal;
import java.util.Set;
import java.util.UUID;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Pageable;
import org.springframework.data.domain.Sort;
import org.springframework.data.jpa.domain.Specification;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
public class TourService {

	private final TourRepository tourRepository;
	private final TourMapper tourMapper;
	private static final Set<String> ALLOWED_SORT_FIELDS = Set.of(
		"createdAt",
		"updatedAt",
		"name",
		"priceAdult",
		"durationDays",
		"ratingAverage"
	);

	public TourService(TourRepository tourRepository, TourMapper tourMapper) {
		this.tourRepository = tourRepository;
		this.tourMapper = tourMapper;
	}

	@Transactional(readOnly = true)
	public Page<TourItemDto> search(String keyword, UUID categoryId, UUID providerId, TourStatus status,
			BigDecimal minPrice, BigDecimal maxPrice, int page, int size, String sortBy, String direction) {
		Specification<Tour> spec = Specification.where(TourSpecifications.status(status))
			.and(TourSpecifications.category(categoryId))
			.and(TourSpecifications.provider(providerId))
			.and(TourSpecifications.nameContains(keyword))
			.and(TourSpecifications.priceAdultBetween(minPrice, maxPrice));

		String safeSortBy = sortBy != null && ALLOWED_SORT_FIELDS.contains(sortBy) ? sortBy : "createdAt";
        Sort sort = Sort.by(direction != null && direction.equalsIgnoreCase("desc") ? Sort.Direction.DESC : Sort.Direction.ASC, safeSortBy);
        Pageable pageable = PageRequest.of(Math.max(0, page), Math.max(1, size), sort);
        // Tour entity đã có @Where(is_deleted = false). Spec và findAll sẽ tự động loại tour đã xoá.
        return tourRepository.findAll(spec, pageable).map(tourMapper::toItemDto);
	}

	@Transactional(readOnly = true)
	public TourDetailDto getById(UUID tourId) {
		Tour tour = tourRepository.findById(tourId)
			.orElseThrow(() -> new BusinessException(ErrorCode.RESOURCE_NOT_FOUND, "Không tìm thấy tour"));
		return tourMapper.toDetailDto(tour);
	}
}


