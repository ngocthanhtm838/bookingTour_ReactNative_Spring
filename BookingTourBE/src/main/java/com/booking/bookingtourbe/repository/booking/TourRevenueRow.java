package com.booking.bookingtourbe.repository.booking;

import java.math.BigDecimal;
import java.util.UUID;

public interface TourRevenueRow {
    UUID getTourId();
    String getTourName();
    long getBookingCount();
    BigDecimal getRevenue();
}


