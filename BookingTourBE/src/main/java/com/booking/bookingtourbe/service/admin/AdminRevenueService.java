package com.booking.bookingtourbe.service.admin;

import com.booking.bookingtourbe.domain.enums.BookingStatus;
import com.booking.bookingtourbe.dto.provider.RevenueSummaryResponse;
import com.booking.bookingtourbe.dto.provider.RevenueTimeseriesItem;
import com.booking.bookingtourbe.repository.booking.BookingRepository;
import java.math.BigDecimal;
import java.time.Instant;
import java.time.LocalDate;
import java.time.ZoneOffset;
import java.util.List;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
public class AdminRevenueService {

    private final BookingRepository bookingRepository;

    public AdminRevenueService(BookingRepository bookingRepository) {
        this.bookingRepository = bookingRepository;
    }

    @Transactional(readOnly = true)
    public RevenueSummaryResponse summary(LocalDate fromDate, LocalDate toDate) {
        Instant from = fromDate != null ? fromDate.atStartOfDay().toInstant(ZoneOffset.UTC) : Instant.EPOCH;
        Instant to = toDate != null ? toDate.plusDays(1).atStartOfDay().toInstant(ZoneOffset.UTC) : Instant.now();
        List<BookingStatus> paid = List.of(BookingStatus.CONFIRMED, BookingStatus.COMPLETED);
        BigDecimal total = bookingRepository.sumRevenueByCreatedBetweenAndStatusIn(from, to, paid);
        return RevenueSummaryResponse.builder()
            .totalRevenue(total)
            .bookingCountsByStatus(null)
            .topTours(null)
            .build();
    }

    @Transactional(readOnly = true)
    public List<RevenueTimeseriesItem> timeseries(LocalDate fromDate, LocalDate toDate) {
        Instant from = fromDate != null ? fromDate.atStartOfDay().toInstant(ZoneOffset.UTC) : Instant.EPOCH;
        Instant to = toDate != null ? toDate.plusDays(1).atStartOfDay().toInstant(ZoneOffset.UTC) : Instant.now();
        List<BookingStatus> paid = List.of(BookingStatus.CONFIRMED, BookingStatus.COMPLETED);
        var rows = bookingRepository.dateRevenue(from, to, paid);
        return rows.stream().map(r -> RevenueTimeseriesItem.builder()
            .date(r.getDate())
            .bookingCount(r.getBookingCount())
            .revenue(r.getRevenue())
            .build()).toList();
    }
}


