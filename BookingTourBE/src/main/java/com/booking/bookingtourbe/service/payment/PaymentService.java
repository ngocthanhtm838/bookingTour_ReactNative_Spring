package com.booking.bookingtourbe.service.payment;

import com.booking.bookingtourbe.domain.booking.Booking;
import com.booking.bookingtourbe.domain.enums.BookingStatus;
import com.booking.bookingtourbe.domain.enums.PaymentStatus;
import com.booking.bookingtourbe.domain.payment.Payment;
import com.booking.bookingtourbe.dto.payment.CreditCardPaymentRequest;
import com.booking.bookingtourbe.dto.payment.PaymentResponse;
import com.booking.bookingtourbe.exception.BusinessException;
import com.booking.bookingtourbe.exception.ErrorCode;
import com.booking.bookingtourbe.repository.booking.BookingRepository;
import com.booking.bookingtourbe.repository.payment.PaymentRepository;
import java.time.Instant;
import java.util.UUID;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
public class PaymentService {

    private final PaymentRepository paymentRepository;
    private final BookingRepository bookingRepository;

    public PaymentService(PaymentRepository paymentRepository, BookingRepository bookingRepository) {
        this.paymentRepository = paymentRepository;
        this.bookingRepository = bookingRepository;
    }

    @Transactional
    public PaymentResponse payByCreditCard(UUID customerId, CreditCardPaymentRequest request) {
        Booking booking = bookingRepository.findById(request.getBookingId())
            .orElseThrow(() -> new BusinessException(ErrorCode.RESOURCE_NOT_FOUND, "Không tìm thấy booking"));

        if (!booking.getCustomer().getUserId().equals(customerId)) {
            throw new BusinessException(ErrorCode.ACCESS_DENIED, "Bạn không sở hữu booking này");
        }

        if (booking.getBookingStatus() == BookingStatus.CONFIRMED) {
            // Đã xác nhận thanh toán, không thay đổi
            Payment payment = paymentRepository.findByBooking_BookingId(booking.getBookingId()).orElse(null);
            return toResponse(payment);
        }

        if (booking.getBookingStatus() != BookingStatus.PENDING) {
            throw new BusinessException(ErrorCode.PAYMENT_FAILED, "Trạng thái booking không hợp lệ để thanh toán");
        }

        // Demo: chấp nhận mọi thẻ, amount theo request và phải khớp tổng tiền
        if (request.getAmount() == null || booking.getTotalAmount() == null || request.getAmount().compareTo(booking.getTotalAmount()) != 0) {
            throw new BusinessException(ErrorCode.PAYMENT_FAILED, "Số tiền thanh toán không khớp tổng tiền");
        }

        Payment payment = paymentRepository.findByBooking_BookingId(booking.getBookingId()).orElse(null);
        if (payment == null) {
            payment = new Payment();
            payment.setBooking(booking);
        }
        payment.setAmount(request.getAmount());
        payment.setStatus(PaymentStatus.SUCCESS);
        payment.setPaymentDate(Instant.now());
        payment.setTransactionId("CC-" + UUID.randomUUID());
        payment = paymentRepository.save(payment);

        booking.setBookingStatus(BookingStatus.CONFIRMED);
        bookingRepository.save(booking);

        return toResponse(payment);
    }

    private PaymentResponse toResponse(Payment payment) {
        if (payment == null) return null;
        PaymentResponse res = new PaymentResponse();
        res.setPaymentId(payment.getPaymentId());
        res.setBookingId(payment.getBooking().getBookingId());
        res.setAmount(payment.getAmount());
        res.setTransactionId(payment.getTransactionId());
        res.setStatus(payment.getStatus());
        res.setPaymentDate(payment.getPaymentDate());
        return res;
    }
}


