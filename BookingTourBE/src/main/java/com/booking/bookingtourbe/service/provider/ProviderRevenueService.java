package com.booking.bookingtourbe.service.provider;

import com.booking.bookingtourbe.domain.enums.BookingStatus;
import com.booking.bookingtourbe.dto.provider.RevenueSummaryResponse;
import com.booking.bookingtourbe.dto.provider.TourRevenueItemResponse;
import com.booking.bookingtourbe.dto.provider.RevenueTimeseriesItem;
import com.booking.bookingtourbe.repository.booking.BookingRepository;
import com.booking.bookingtourbe.repository.booking.TourRevenueRow;
import java.math.BigDecimal;
import java.time.Instant;
import java.time.LocalDate;
import java.time.ZoneOffset;
import java.util.EnumMap;
import java.util.List;
import java.util.Map;
import java.util.UUID;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
public class ProviderRevenueService {

    private final BookingRepository bookingRepository;

    public ProviderRevenueService(BookingRepository bookingRepository) {
        this.bookingRepository = bookingRepository;
    }

    @Transactional(readOnly = true)
    public RevenueSummaryResponse summary(UUID providerId, LocalDate fromDate, LocalDate toDate) {
        Instant from = fromDate != null ? fromDate.atStartOfDay().toInstant(ZoneOffset.UTC) : Instant.EPOCH;
        Instant to = toDate != null ? toDate.plusDays(1).atStartOfDay().toInstant(ZoneOffset.UTC) : Instant.now();
        List<BookingStatus> paidStatuses = List.of(BookingStatus.CONFIRMED, BookingStatus.COMPLETED);
        BigDecimal total = bookingRepository.sumRevenueByProviderAndCreatedBetweenAndStatusIn(providerId, from, to, paidStatuses);

        Map<String, Long> counts = new java.util.HashMap<>();
        for (var row : bookingRepository.countByStatusForProviderAndCreatedBetween(providerId, from, to)) {
            counts.put(row.getStatus().name(), row.getCnt());
        }
        var top = bookingRepository.tourRevenueForProvider(providerId, null, from, to, paidStatuses, PageRequest.of(0, 5))
            .map(r -> TourRevenueItemResponse.builder()
                .tourId(r.getTourId())
                .tourName(r.getTourName())
                .bookingCount(r.getBookingCount())
                .revenue(r.getRevenue())
                .build())
            .getContent();
        return RevenueSummaryResponse.builder().totalRevenue(total).bookingCountsByStatus(counts).topTours(top).build();
    }

    @Transactional(readOnly = true)
    public Page<TourRevenueItemResponse> byTour(UUID providerId, LocalDate fromDate, LocalDate toDate, int page, int size) {
        Instant from = fromDate != null ? fromDate.atStartOfDay().toInstant(ZoneOffset.UTC) : Instant.EPOCH;
        Instant to = toDate != null ? toDate.plusDays(1).atStartOfDay().toInstant(ZoneOffset.UTC) : Instant.now();
        List<BookingStatus> paidStatuses = List.of(BookingStatus.CONFIRMED, BookingStatus.COMPLETED);
        Pageable pageable = PageRequest.of(Math.max(0, page), Math.max(1, size));
        Page<TourRevenueRow> pageRows = bookingRepository.tourRevenueForProvider(providerId, null, from, to, paidStatuses, pageable);
        return pageRows.map(r -> TourRevenueItemResponse.builder()
            .tourId(r.getTourId())
            .tourName(r.getTourName())
            .bookingCount(r.getBookingCount())
            .revenue(r.getRevenue())
            .build());
    }

    @Transactional(readOnly = true)
    public List<RevenueTimeseriesItem> timeseries(UUID providerId, LocalDate fromDate, LocalDate toDate) {
        Instant from = fromDate != null ? fromDate.atStartOfDay().toInstant(ZoneOffset.UTC) : Instant.EPOCH;
        Instant to = toDate != null ? toDate.plusDays(1).atStartOfDay().toInstant(ZoneOffset.UTC) : Instant.now();
        List<BookingStatus> paidStatuses = List.of(BookingStatus.CONFIRMED, BookingStatus.COMPLETED);
        var rows = bookingRepository.dateRevenueForProvider(providerId, null, from, to, paidStatuses);
        return rows.stream().map(r -> RevenueTimeseriesItem.builder()
            .date(r.getDate())
            .bookingCount(r.getBookingCount())
            .revenue(r.getRevenue())
            .build()).toList();
    }

    @Transactional(readOnly = true)
    public List<RevenueTimeseriesItem> timeseriesByTour(UUID providerId, UUID tourId, LocalDate fromDate, LocalDate toDate) {
        Instant from = fromDate != null ? fromDate.atStartOfDay().toInstant(ZoneOffset.UTC) : Instant.EPOCH;
        Instant to = toDate != null ? toDate.plusDays(1).atStartOfDay().toInstant(ZoneOffset.UTC) : Instant.now();
        List<BookingStatus> paidStatuses = List.of(BookingStatus.CONFIRMED, BookingStatus.COMPLETED);
        var rows = bookingRepository.dateRevenueForProvider(providerId, tourId, from, to, paidStatuses);
        return rows.stream().map(r -> RevenueTimeseriesItem.builder()
            .date(r.getDate())
            .bookingCount(r.getBookingCount())
            .revenue(r.getRevenue())
            .build()).toList();
    }
}


