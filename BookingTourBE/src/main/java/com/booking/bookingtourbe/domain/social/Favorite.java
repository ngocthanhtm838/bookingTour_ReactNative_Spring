package com.booking.bookingtourbe.domain.social;

import com.booking.bookingtourbe.domain.base.BaseSoftDeleteEntity;
import com.booking.bookingtourbe.domain.tour.Tour;
import com.booking.bookingtourbe.domain.user.User;
import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.FetchType;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.Index;
import jakarta.persistence.JoinColumn;
import jakarta.persistence.ManyToOne;
import jakarta.persistence.Table;
import java.util.UUID;
import lombok.AccessLevel;
import lombok.Getter;
import lombok.Setter;
import lombok.experimental.FieldDefaults;
import org.hibernate.annotations.SQLDelete;
import org.hibernate.annotations.Where;
import org.hibernate.annotations.NotFound;
import org.hibernate.annotations.NotFoundAction;

@Getter
@Setter
@Entity
@Table(
    name = "favorites",
    indexes = {
        @Index(name = "idx_favorites_customer_tour", columnList = "customer_id,tour_id")
    }
)
@SQLDelete(sql = "UPDATE favorites SET is_deleted = true, deleted_at = CURRENT_TIMESTAMP WHERE favorite_id = ?")
@Where(clause = "is_deleted = false")
@FieldDefaults(level = AccessLevel.PRIVATE)
public class Favorite extends BaseSoftDeleteEntity {

    @Id
    @GeneratedValue(strategy = GenerationType.UUID)
    @Column(name = "favorite_id", nullable = false, updatable = false, unique = true)
    UUID favoriteId;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "customer_id", nullable = false)
    @NotFound(action = NotFoundAction.IGNORE)
    User customer;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "tour_id", nullable = false)
    @NotFound(action = NotFoundAction.IGNORE)
    Tour tour;
}


