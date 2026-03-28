package com.booking.bookingtourbe.repository.tour;

import com.booking.bookingtourbe.domain.enums.TourStatus;
import com.booking.bookingtourbe.domain.tour.Tour;
import java.math.BigDecimal;
import java.util.UUID;
import org.springframework.data.jpa.domain.Specification;

public class TourSpecifications {

	public static Specification<Tour> status(TourStatus status) {
		return (root, query, cb) -> status == null ? null : cb.equal(root.get("status"), status);
	}

	public static Specification<Tour> category(UUID categoryId) {
		return (root, query, cb) -> categoryId == null ? null : cb.equal(root.get("category").get("categoryId"), categoryId);
	}

	public static Specification<Tour> provider(UUID providerId) {
		return (root, query, cb) -> providerId == null ? null : cb.equal(root.get("provider").get("providerId"), providerId);
	}

	public static Specification<Tour> nameContains(String keyword) {
		return (root, query, cb) -> keyword == null || keyword.isBlank() ? null : cb.like(cb.lower(root.get("name")), "%" + keyword.toLowerCase() + "%");
	}

	public static Specification<Tour> priceAdultBetween(BigDecimal min, BigDecimal max) {
		return (root, query, cb) -> {
			if (min == null && max == null) return null;
			if (min != null && max != null) return cb.between(root.get("priceAdult"), min, max);
			if (min != null) return cb.greaterThanOrEqualTo(root.get("priceAdult"), min);
			return cb.lessThanOrEqualTo(root.get("priceAdult"), max);
		};
	}
}


