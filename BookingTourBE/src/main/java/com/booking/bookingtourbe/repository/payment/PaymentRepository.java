package com.booking.bookingtourbe.repository.payment;

import com.booking.bookingtourbe.domain.payment.Payment;
import java.util.Optional;
import java.util.UUID;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface PaymentRepository extends JpaRepository<Payment, UUID> {

    Optional<Payment> findByBooking_BookingId(UUID bookingId);
}


