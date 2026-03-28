package com.booking.bookingtourbe.service.social;

import com.booking.bookingtourbe.domain.social.Feedback;
import com.booking.bookingtourbe.domain.tour.Tour;
import com.booking.bookingtourbe.domain.user.User;
import com.booking.bookingtourbe.dto.social.FeedbackCreateRequest;
import com.booking.bookingtourbe.dto.social.FeedbackResponse;
import com.booking.bookingtourbe.exception.BusinessException;
import com.booking.bookingtourbe.exception.ErrorCode;
import com.booking.bookingtourbe.mapper.FeedbackMapper;
import com.booking.bookingtourbe.repository.booking.BookingRepository;
import com.booking.bookingtourbe.repository.social.FeedbackRepository;
import com.booking.bookingtourbe.repository.tour.TourRepository;
import com.booking.bookingtourbe.repository.user.UserRepository;
import java.math.BigDecimal;
import java.util.UUID;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
public class FeedbackService {

    private final FeedbackRepository feedbackRepository;
    private final UserRepository userRepository;
    private final TourRepository tourRepository;
    private final FeedbackMapper feedbackMapper;

    public FeedbackService(FeedbackRepository feedbackRepository, UserRepository userRepository, TourRepository tourRepository,
                           FeedbackMapper feedbackMapper) {
        this.feedbackRepository = feedbackRepository;
        this.userRepository = userRepository;
        this.tourRepository = tourRepository;
        this.feedbackMapper = feedbackMapper;
    }

    @Transactional
    public FeedbackResponse create(UUID customerId, UUID tourId, FeedbackCreateRequest request) {
        User customer = userRepository.findById(customerId)
            .orElseThrow(() -> new BusinessException(ErrorCode.USER_NOT_FOUND, "Không tìm thấy người dùng"));
        Tour tour = tourRepository.findById(tourId)
            .orElseThrow(() -> new BusinessException(ErrorCode.RESOURCE_NOT_FOUND, "Không tìm thấy tour"));

        // Cho phép đánh giá không phụ thuộc trạng thái booking

        // Không cho đánh giá trùng
        if (feedbackRepository.existsByCustomer_UserIdAndTour_TourId(customerId, tourId)) {
            throw new BusinessException(ErrorCode.DUPLICATE_RESOURCE, "Bạn đã đánh giá tour này");
        }

        Feedback fb = new Feedback();
        fb.setCustomer(customer);
        fb.setTour(tour);
        fb.setRating(request.getRating());
        fb.setComment(request.getComment());
        fb = feedbackRepository.save(fb);

        // Cập nhật ratingAverage của tour
        Double avg = feedbackRepository.avgRatingByTour(tourId);
        if (avg == null) avg = 0d;
        tour.setRatingAverage(BigDecimal.valueOf(Math.round(avg * 10.0) / 10.0));
        tourRepository.save(tour);

        return feedbackMapper.toResponse(fb);
    }

    @Transactional(readOnly = true)
    public Page<FeedbackResponse> listByTour(UUID tourId, int page, int size) {
        Pageable pageable = PageRequest.of(Math.max(0, page), Math.max(1, size));
        return feedbackRepository.findByTour_TourId(tourId, pageable).map(feedbackMapper::toResponse);
    }
}


