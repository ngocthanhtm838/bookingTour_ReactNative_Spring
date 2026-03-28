package com.booking.bookingtourbe.service.booking;

import com.booking.bookingtourbe.domain.booking.Booking;
import com.booking.bookingtourbe.domain.enums.BookingStatus;
import com.booking.bookingtourbe.repository.booking.BookingRepository;
import java.time.Instant;
import java.time.temporal.ChronoUnit;
import java.util.List;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.scheduling.annotation.Scheduled;
import org.springframework.stereotype.Component;
import org.springframework.transaction.annotation.Transactional;

@Component
public class BookingCleanupScheduler {

    private static final Logger log = LoggerFactory.getLogger(BookingCleanupScheduler.class);

    private final BookingRepository bookingRepository;

    public BookingCleanupScheduler(BookingRepository bookingRepository) {
        this.bookingRepository = bookingRepository;
    }

    // Chạy mỗi 30 giây, huỷ các booking PENDING quá 2 phút 
    @Scheduled(fixedDelay = 30000)
    @Transactional
    public void cancelExpiredPendingBookings() {
        Instant cutoff = Instant.now().minus(2, ChronoUnit.MINUTES);
        List<Booking> expired = bookingRepository.findByBookingStatusAndCreatedAtBefore(BookingStatus.PENDING, cutoff);
        if (expired.isEmpty()) return;
        for (Booking b : expired) {
            if (b.getBookingStatus() == BookingStatus.PENDING) {
                b.setBookingStatus(BookingStatus.CANCELED);
            }
        }
        bookingRepository.saveAll(expired);
        log.info("Canceled {} pending bookings older than 2 minutes", expired.size());
    }
}


