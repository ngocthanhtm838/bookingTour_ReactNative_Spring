package com.booking.bookingtourbe.repository.social;

import com.booking.bookingtourbe.domain.social.Feedback;
import java.util.UUID;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

@Repository
public interface FeedbackRepository extends JpaRepository<Feedback, UUID> {

    Page<Feedback> findByTour_TourId(UUID tourId, Pageable pageable);

    Page<Feedback> findByTour_Provider_ProviderId(UUID providerId, Pageable pageable);

    boolean existsByCustomer_UserIdAndTour_TourId(UUID customerId, UUID tourId);

    long countByTour_TourId(UUID tourId);

    @Query(
        "select coalesce(avg(f.rating), 0) from Feedback f where f.tour.tourId = :tourId"
    )
    Double avgRatingByTour(@Param("tourId") UUID tourId);
}


