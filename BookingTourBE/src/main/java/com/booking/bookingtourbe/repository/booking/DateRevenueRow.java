package com.booking.bookingtourbe.repository.booking;

import java.math.BigDecimal;
import java.time.LocalDate;

public interface DateRevenueRow {
    LocalDate getDate();
    long getBookingCount();
    BigDecimal getRevenue();
}


