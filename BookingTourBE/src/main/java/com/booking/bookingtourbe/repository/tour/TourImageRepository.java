package com.booking.bookingtourbe.repository.tour;

import com.booking.bookingtourbe.domain.tour.TourImage;
import java.util.UUID;
import java.util.List;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface TourImageRepository extends JpaRepository<TourImage, UUID> {
    List<TourImage> findByTour_TourId(UUID tourId);
}


