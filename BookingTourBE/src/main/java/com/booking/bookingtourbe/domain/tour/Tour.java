package com.booking.bookingtourbe.domain.tour;

import com.booking.bookingtourbe.domain.base.BaseSoftDeleteEntity;
import com.booking.bookingtourbe.domain.enums.TourStatus;
import com.booking.bookingtourbe.domain.provider.ProviderCompany;
import com.booking.bookingtourbe.domain.taxonomy.Category;
import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.EnumType;
import jakarta.persistence.Enumerated;
import jakarta.persistence.FetchType;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.Index;
import jakarta.persistence.JoinColumn;
import jakarta.persistence.ManyToOne;
import jakarta.persistence.OneToMany;
import jakarta.persistence.Table;
import java.math.BigDecimal;
import java.util.List;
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
    name = "tours",
    indexes = {
        @Index(name = "idx_tours_status", columnList = "status"),
        @Index(name = "idx_tours_category", columnList = "category_id")
    }
)
@SQLDelete(sql = "UPDATE tours SET is_deleted = true, deleted_at = CURRENT_TIMESTAMP WHERE tour_id = ?")
@Where(clause = "is_deleted = false")
@FieldDefaults(level = AccessLevel.PRIVATE)
public class Tour extends BaseSoftDeleteEntity {

    @Id
    @GeneratedValue(strategy = GenerationType.UUID)
    @Column(name = "tour_id", nullable = false, updatable = false, unique = true)
    UUID tourId;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "provider_id", nullable = false)
    @NotFound(action = NotFoundAction.IGNORE)
    ProviderCompany provider;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "category_id", nullable = false)
    @NotFound(action = NotFoundAction.IGNORE)
    Category category;

    @Column(name = "name", nullable = false, length = 150)
    String name;

    @Column(name = "description", nullable = false, columnDefinition = "TEXT")
    String description;

    @Column(name = "price_adult", nullable = false, precision = 13, scale = 0)
    BigDecimal priceAdult;

    @Column(name = "price_child", precision = 13 , scale = 0)
    BigDecimal priceChild;

    @Column(name = "duration_days", nullable = false)
    Integer durationDays;

    @Column(name = "departure_place", nullable = false, length = 100)
    String departurePlace;

    @Column(name = "rating_average", precision = 2, scale = 1)
    java.math.BigDecimal ratingAverage = java.math.BigDecimal.ZERO;

    @Enumerated(EnumType.STRING)
    @Column(name = "status", nullable = false, length = 30)
    TourStatus status;

    @OneToMany(mappedBy = "tour", fetch = FetchType.LAZY)
    List<TourImage> images;

    @Column(name = "is_favorites", nullable = false)
    boolean isFavorites = false;
}


