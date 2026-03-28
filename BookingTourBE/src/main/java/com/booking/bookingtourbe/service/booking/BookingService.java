package com.booking.bookingtourbe.service.booking;

import com.booking.bookingtourbe.domain.booking.Booking;
import com.booking.bookingtourbe.domain.booking.BookingTraveler;
import com.booking.bookingtourbe.domain.enums.BookingStatus;
import com.booking.bookingtourbe.domain.tour.Tour;
import com.booking.bookingtourbe.domain.user.User;
import com.booking.bookingtourbe.dto.booking.BookingResponse;
import com.booking.bookingtourbe.dto.booking.BookingTravelerDto;
import com.booking.bookingtourbe.dto.booking.CreateBookingRequest;
import com.booking.bookingtourbe.exception.BusinessException;
import com.booking.bookingtourbe.exception.ErrorCode;
import com.booking.bookingtourbe.mapper.BookingMapper;
import com.booking.bookingtourbe.repository.booking.BookingRepository;
import com.booking.bookingtourbe.repository.tour.TourRepository;
import com.booking.bookingtourbe.repository.user.UserRepository;
import java.math.BigDecimal;
import java.util.ArrayList;
import java.util.List;
import java.util.UUID;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
public class BookingService {

	private final BookingRepository bookingRepository;
	private final TourRepository tourRepository;
	private final UserRepository userRepository;
	private final BookingMapper bookingMapper;

	public BookingService(BookingRepository bookingRepository, TourRepository tourRepository, UserRepository userRepository, BookingMapper bookingMapper) {
		this.bookingRepository = bookingRepository;
		this.tourRepository = tourRepository;
		this.userRepository = userRepository;
		this.bookingMapper = bookingMapper;
	}

	@Transactional
	public BookingResponse create(UUID customerId, CreateBookingRequest request) {
		User customer = userRepository.findById(customerId)
			.orElseThrow(() -> new BusinessException(ErrorCode.UNAUTHORIZED, "Tài khoản không hợp lệ"));
		Tour tour = tourRepository.findById(request.getTourId())
			.orElseThrow(() -> new BusinessException(ErrorCode.RESOURCE_NOT_FOUND, "Không tìm thấy tour"));

		Booking booking = new Booking();
		booking.setCustomer(customer);
		booking.setTour(tour);
		booking.setDepartureDate(request.getDepartureDate());
		booking.setAdultCount(request.getAdultCount());
		booking.setChildCount(request.getChildCount());
		booking.setPaymentMethod(request.getPaymentMethod());
		booking.setBookingStatus(BookingStatus.PENDING);

		BigDecimal total = tour.getPriceAdult().multiply(BigDecimal.valueOf(request.getAdultCount()));
		if (tour.getPriceChild() != null && request.getChildCount() > 0) {
			total = total.add(tour.getPriceChild().multiply(BigDecimal.valueOf(request.getChildCount())));
		}
		booking.setTotalAmount(total);

		List<BookingTraveler> travelers = new ArrayList<>();
		if (request.getTravelers() != null) {
			for (BookingTravelerDto dto : request.getTravelers()) {
				BookingTraveler t = new BookingTraveler();
				t.setBooking(booking);
				t.setFullName(dto.getFullName());
				t.setDateOfBirth(dto.getDateOfBirth());
				t.setType(dto.getType());
				travelers.add(t);
			}
		}
		booking.setTravelers(travelers);

		booking = bookingRepository.save(booking);
		return bookingMapper.toResponse(booking);
	}

	@Transactional(readOnly = true)
	public Page<BookingResponse> myBookings(UUID customerId, BookingStatus status, int page, int size) {
		Pageable pageable = PageRequest.of(Math.max(0, page), Math.max(1, size));
		Page<Booking> result = status == null
			? bookingRepository.findByCustomer_UserId(customerId, pageable)
			: bookingRepository.findByCustomer_UserIdAndBookingStatus(customerId, status, pageable);
		return result.map(bookingMapper::toResponse);
	}

    @org.springframework.beans.factory.annotation.Value("${booking.cancel-before-days:2}")
    private int cancelBeforeDays;

    @Transactional
    public void cancel(UUID customerId, UUID bookingId, String reason) {
        Booking booking = bookingRepository.findByBookingIdAndCustomer_UserId(bookingId, customerId)
                .orElseThrow(() -> new BusinessException(ErrorCode.RESOURCE_NOT_FOUND, "Không tìm thấy booking"));
        if (booking.getBookingStatus() == BookingStatus.CANCELED || booking.getBookingStatus() == BookingStatus.COMPLETED) {
            throw new BusinessException(ErrorCode.VALIDATION_FAILED, "Trạng thái booking không cho phép hủy");
        }
        java.time.LocalDate today = java.time.LocalDate.now();
        if (!booking.getDepartureDate().minusDays(cancelBeforeDays).isAfter(today)) {
            throw new BusinessException(ErrorCode.BOOKING_NOT_CANCELLABLE, "Chỉ được hủy trước ngày khởi hành " + cancelBeforeDays + " ngày");
        }
        booking.setBookingStatus(BookingStatus.CANCELED);
        booking.setCancellationReason(reason);
        bookingRepository.save(booking);
    }
}


