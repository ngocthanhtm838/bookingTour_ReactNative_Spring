package com.booking.bookingtourbe.repository.user;

import com.booking.bookingtourbe.domain.user.PasswordResetToken;
import com.booking.bookingtourbe.domain.user.User;
import java.time.Instant;
import java.util.Optional;
import java.util.UUID;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface PasswordResetTokenRepository extends JpaRepository<PasswordResetToken, UUID> {
	Optional<PasswordResetToken> findTopByUserAndUsedFalseAndExpiresAtAfterOrderByCreatedAtDesc(User user, Instant now);
}


