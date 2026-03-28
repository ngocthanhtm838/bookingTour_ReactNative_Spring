package com.booking.bookingtourbe.repository.booking;

import com.booking.bookingtourbe.domain.booking.Booking;
import com.booking.bookingtourbe.domain.enums.BookingStatus;
import java.math.BigDecimal;
import java.time.Instant;
import java.util.List;
import java.util.Optional;
import java.util.UUID;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

@Repository
public interface BookingRepository extends JpaRepository<Booking, UUID> {

	Page<Booking> findByCustomer_UserId(UUID customerId, Pageable pageable);

	Page<Booking> findByCustomer_UserIdAndBookingStatus(UUID customerId, BookingStatus status, Pageable pageable);

	Optional<Booking> findByBookingIdAndCustomer_UserId(UUID bookingId, UUID customerId);

	long countByBookingStatus(BookingStatus status);

	java.util.List<Booking> findByBookingStatusAndCreatedAtBefore(BookingStatus status, Instant before);

	// Provider queries - exclude bookings whose tours were soft-deleted
	Page<Booking> findByTour_Provider_ProviderIdAndTour_IsDeletedFalse(UUID providerId, Pageable pageable);

	Page<Booking> findByTour_Provider_ProviderIdAndTour_IsDeletedFalseAndBookingStatus(UUID providerId, BookingStatus status, Pageable pageable);

	Page<Booking> findByTour_Provider_ProviderIdAndTour_TourIdAndTour_IsDeletedFalse(UUID providerId, UUID tourId, Pageable pageable);

	java.util.Optional<Booking> findByBookingIdAndTour_Provider_ProviderIdAndTour_IsDeletedFalse(UUID bookingId, UUID providerId);

    @Query("select coalesce(sum(b.totalAmount),0) from Booking b where b.tour.provider.providerId = :providerId and b.tour.isDeleted = false and b.createdAt between :from and :to and b.bookingStatus in :statuses")
    BigDecimal sumRevenueByProviderAndCreatedBetweenAndStatusIn(
        @Param("providerId") UUID providerId,
        @Param("from") Instant from,
        @Param("to") Instant to,
        @Param("statuses") List<BookingStatus> statuses
    );

    @Query("select b.bookingStatus as status, count(b) as cnt from Booking b where b.tour.provider.providerId = :providerId and b.tour.isDeleted = false and b.createdAt between :from and :to group by b.bookingStatus")
    List<BookingStatusCountRow> countByStatusForProviderAndCreatedBetween(
        @Param("providerId") UUID providerId,
        @Param("from") Instant from,
        @Param("to") Instant to
    );

    @Query("select b.tour.tourId as tourId, b.tour.name as tourName, count(b) as bookingCount, coalesce(sum(b.totalAmount),0) as revenue from Booking b where b.tour.provider.providerId = :providerId and (:tourId is null or b.tour.tourId = :tourId) and b.tour.isDeleted = false and b.createdAt between :from and :to and b.bookingStatus in :statuses group by b.tour.tourId, b.tour.name order by revenue desc")
    Page<TourRevenueRow> tourRevenueForProvider(
        @Param("providerId") UUID providerId,
        @Param("tourId") UUID tourId,
        @Param("from") Instant from,
        @Param("to") Instant to,
        @Param("statuses") List<BookingStatus> statuses,
        Pageable pageable
    );

    @Query("select function('date', b.createdAt) as date, count(b) as bookingCount, coalesce(sum(b.totalAmount),0) as revenue from Booking b where b.tour.provider.providerId = :providerId and (:tourId is null or b.tour.tourId = :tourId) and b.tour.isDeleted = false and b.createdAt between :from and :to and b.bookingStatus in :statuses group by function('date', b.createdAt) order by date asc")
    List<DateRevenueRow> dateRevenueForProvider(
        @Param("providerId") UUID providerId,
        @Param("tourId") UUID tourId,
        @Param("from") Instant from,
        @Param("to") Instant to,
        @Param("statuses") List<BookingStatus> statuses
    );

    // Admin revenue (toàn hệ thống)
    @Query("select coalesce(sum(b.totalAmount),0) from Booking b where b.isDeleted = false and b.createdAt between :from and :to and b.bookingStatus in :statuses")
    BigDecimal sumRevenueByCreatedBetweenAndStatusIn(
        @Param("from") Instant from,
        @Param("to") Instant to,
        @Param("statuses") List<BookingStatus> statuses
    );

    @Query("select function('date', b.createdAt) as date, count(b) as bookingCount, coalesce(sum(b.totalAmount),0) as revenue from Booking b where b.isDeleted = false and b.createdAt between :from and :to and b.bookingStatus in :statuses group by function('date', b.createdAt) order by date asc")
    List<DateRevenueRow> dateRevenue(
        @Param("from") Instant from,
        @Param("to") Instant to,
        @Param("statuses") List<BookingStatus> statuses
    );
}


