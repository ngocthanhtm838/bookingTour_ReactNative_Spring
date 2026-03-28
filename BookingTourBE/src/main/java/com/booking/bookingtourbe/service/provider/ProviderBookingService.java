package com.booking.bookingtourbe.service.provider;

import com.booking.bookingtourbe.domain.enums.BookingStatus;
import com.booking.bookingtourbe.dto.provider.ProviderBookingItemResponse;
import com.booking.bookingtourbe.dto.provider.ProviderBookingDetailResponse;
import com.booking.bookingtourbe.exception.BusinessException;
import com.booking.bookingtourbe.exception.ErrorCode;
import com.booking.bookingtourbe.mapper.ProviderBookingMapper;
import com.booking.bookingtourbe.repository.booking.BookingRepository;
import java.time.LocalDate;
import java.util.UUID;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
public class ProviderBookingService {

    private final BookingRepository bookingRepository;
    private final ProviderBookingMapper providerBookingMapper;

    public ProviderBookingService(BookingRepository bookingRepository, ProviderBookingMapper providerBookingMapper) {
        this.bookingRepository = bookingRepository;
        this.providerBookingMapper = providerBookingMapper;
    }

    @Transactional(readOnly = true)
    public Page<ProviderBookingItemResponse> list(UUID providerId, UUID tourId, BookingStatus status, int page, int size) {
        Pageable pageable = PageRequest.of(Math.max(0, page), Math.max(1, size));
        if (tourId != null) {
            return bookingRepository
                .findByTour_Provider_ProviderIdAndTour_TourIdAndTour_IsDeletedFalse(providerId, tourId, pageable)
                .map(providerBookingMapper::toItem);
        }
        if (status != null) {
            return bookingRepository
                .findByTour_Provider_ProviderIdAndTour_IsDeletedFalseAndBookingStatus(providerId, status, pageable)
                .map(providerBookingMapper::toItem);
        }
        return bookingRepository
            .findByTour_Provider_ProviderIdAndTour_IsDeletedFalse(providerId, pageable)
            .map(providerBookingMapper::toItem);
    }

    @Transactional
    public void updateStatus(UUID providerId, UUID bookingId, BookingStatus status) {
        var booking = bookingRepository.findById(bookingId)
            .orElseThrow(() -> new BusinessException(ErrorCode.RESOURCE_NOT_FOUND, "Không tìm thấy booking"));
        if (!booking.getTour().getProvider().getProviderId().equals(providerId)) {
            throw new BusinessException(ErrorCode.ACCESS_DENIED, "Không có quyền cập nhật booking này");
        }
        booking.setBookingStatus(status);
        bookingRepository.save(booking);
    }

    @Transactional(readOnly = true)
    public ProviderBookingDetailResponse getDetail(UUID providerId, UUID bookingId) {
        var booking = bookingRepository
            .findByBookingIdAndTour_Provider_ProviderIdAndTour_IsDeletedFalse(bookingId, providerId)
            .orElseThrow(() -> new BusinessException(ErrorCode.RESOURCE_NOT_FOUND, "Không tìm thấy booking"));
        return providerBookingMapper.toDetail(booking);
    }
}


