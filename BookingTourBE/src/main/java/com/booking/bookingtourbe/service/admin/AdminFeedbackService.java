package com.booking.bookingtourbe.service.admin;

import com.booking.bookingtourbe.domain.social.Feedback;
import com.booking.bookingtourbe.dto.social.FeedbackResponse;
import com.booking.bookingtourbe.exception.BusinessException;
import com.booking.bookingtourbe.exception.ErrorCode;
import com.booking.bookingtourbe.mapper.FeedbackMapper;
import com.booking.bookingtourbe.repository.social.FeedbackRepository;
import java.util.UUID;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
public class AdminFeedbackService {

    private final FeedbackRepository feedbackRepository;
    private final FeedbackMapper feedbackMapper;

    public AdminFeedbackService(FeedbackRepository feedbackRepository, FeedbackMapper feedbackMapper) {
        this.feedbackRepository = feedbackRepository;
        this.feedbackMapper = feedbackMapper;
    }

    @Transactional(readOnly = true)
    public Page<FeedbackResponse> listByProvider(UUID providerId, int page, int size) {
        Pageable pageable = PageRequest.of(Math.max(0, page), Math.max(1, size));
        return feedbackRepository.findByTour_Provider_ProviderId(providerId, pageable).map(feedbackMapper::toResponse);
    }

    @Transactional(readOnly = true)
    public Page<FeedbackResponse> listByTour(UUID tourId, int page, int size) {
        Pageable pageable = PageRequest.of(Math.max(0, page), Math.max(1, size));
        return feedbackRepository.findByTour_TourId(tourId, pageable).map(feedbackMapper::toResponse);
    }

    @Transactional
    public void delete(UUID feedbackId) {
        Feedback f = feedbackRepository.findById(feedbackId)
            .orElseThrow(() -> new BusinessException(ErrorCode.RESOURCE_NOT_FOUND, "Không tìm thấy feedback"));
        feedbackRepository.delete(f); // soft-delete
    }
}


