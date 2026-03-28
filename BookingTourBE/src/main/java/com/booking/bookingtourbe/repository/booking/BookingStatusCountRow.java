package com.booking.bookingtourbe.repository.booking;

import com.booking.bookingtourbe.domain.enums.BookingStatus;

public interface BookingStatusCountRow {
    BookingStatus getStatus();
    Long getCnt();
}


