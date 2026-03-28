package com.booking.bookingtourbe.repository.social;

import com.booking.bookingtourbe.domain.social.Favorite;
import java.util.Optional;
import java.util.UUID;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface FavoriteRepository extends JpaRepository<Favorite, UUID> {
	Page<Favorite> findByCustomer_UserId(UUID customerId, Pageable pageable);
	Optional<Favorite> findByCustomer_UserIdAndTour_TourId(UUID customerId, UUID tourId);

	long countByTour_TourId(UUID tourId);
}


