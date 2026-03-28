package com.booking.bookingtourbe.service.social;

import com.booking.bookingtourbe.domain.social.Favorite;
import com.booking.bookingtourbe.domain.tour.Tour;
import com.booking.bookingtourbe.domain.user.User;
import com.booking.bookingtourbe.dto.social.FavoriteResponse;
import com.booking.bookingtourbe.exception.BusinessException;
import com.booking.bookingtourbe.exception.ErrorCode;
import com.booking.bookingtourbe.mapper.FavoriteMapper;
import com.booking.bookingtourbe.repository.social.FavoriteRepository;
import com.booking.bookingtourbe.repository.tour.TourRepository;
import com.booking.bookingtourbe.repository.user.UserRepository;
import java.util.UUID;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Pageable;
import org.springframework.data.domain.PageImpl;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
public class FavoriteService {

	private final FavoriteRepository favoriteRepository;
	private final UserRepository userRepository;
	private final TourRepository tourRepository;
    private final FavoriteMapper favoriteMapper;

    public FavoriteService(FavoriteRepository favoriteRepository, UserRepository userRepository, TourRepository tourRepository, FavoriteMapper favoriteMapper) {
		this.favoriteRepository = favoriteRepository;
		this.userRepository = userRepository;
		this.tourRepository = tourRepository;
        this.favoriteMapper = favoriteMapper;
	}

	@Transactional
	public void add(UUID customerId, UUID tourId) {
		User customer = userRepository.findById(customerId)
			.orElseThrow(() -> new BusinessException(ErrorCode.USER_NOT_FOUND, "Không tìm thấy người dùng"));
		Tour tour = tourRepository.findById(tourId)
			.orElseThrow(() -> new BusinessException(ErrorCode.RESOURCE_NOT_FOUND, "Không tìm thấy tour"));
		boolean exists = favoriteRepository.findByCustomer_UserIdAndTour_TourId(customerId, tourId).isPresent();
		if (exists) return; // idempotent
		Favorite f = new Favorite();
		f.setCustomer(customer);
		f.setTour(tour);
		favoriteRepository.save(f);
		// Đánh dấu tour đã được yêu thích
		tour.setFavorites(true);
		tourRepository.save(tour);
	}

	@Transactional
	public void remove(UUID customerId, UUID tourId) {
		favoriteRepository.findByCustomer_UserIdAndTour_TourId(customerId, tourId)
			.ifPresent(fav -> {
				favoriteRepository.delete(fav);
				// Nếu không còn ai yêu thích tour này thì gỡ cờ
				long remain = favoriteRepository.countByTour_TourId(tourId);
				if (remain == 0) {
					Tour t = tourRepository.findById(tourId)
						.orElse(null);
					if (t != null) {
						t.setFavorites(false);
						tourRepository.save(t);
					}
				}
			});
	}

    @Transactional(readOnly = true)
    public Page<FavoriteResponse> list(UUID customerId, int page, int size) {
        Pageable pageable = PageRequest.of(Math.max(0, page), Math.max(1, size));
        Page<Favorite> favorites = favoriteRepository.findByCustomer_UserId(customerId, pageable);
        return favorites.map(favoriteMapper::toResponse);
    }
}


