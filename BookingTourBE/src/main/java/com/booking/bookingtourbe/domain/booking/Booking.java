package com.booking.bookingtourbe.domain.booking;

import com.booking.bookingtourbe.domain.base.BaseSoftDeleteEntity;
import com.booking.bookingtourbe.domain.enums.BookingStatus;
import com.booking.bookingtourbe.domain.enums.PaymentMethod;
import com.booking.bookingtourbe.domain.tour.Tour;
import com.booking.bookingtourbe.domain.user.User;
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
import java.time.LocalDate;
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
    name = "bookings",
    indexes = {
        @Index(name = "idx_bookings_customer_tour_date", columnList = "customer_id,tour_id,departure_date")
    }
)
@SQLDelete(sql = "UPDATE bookings SET is_deleted = true, deleted_at = CURRENT_TIMESTAMP WHERE booking_id = ?")
@Where(clause = "is_deleted = false")
@FieldDefaults(level = AccessLevel.PRIVATE)
public class Booking extends BaseSoftDeleteEntity {

    @Id
    @GeneratedValue(strategy = GenerationType.UUID)
    @Column(name = "booking_id", nullable = false, updatable = false, unique = true)
    UUID bookingId;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "customer_id", nullable = false)
    @NotFound(action = NotFoundAction.IGNORE)
    User customer;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "tour_id", nullable = false)
    @NotFound(action = NotFoundAction.IGNORE)
    Tour tour;

    @Column(name = "departure_date", nullable = false)
    LocalDate departureDate;

    @Column(name = "adult_count", nullable = false)
    Integer adultCount;

    @Column(name = "child_count", nullable = false)
    Integer childCount = 0;

    @Column(name = "total_amount", nullable = false, precision = 15, scale = 0)
    BigDecimal totalAmount;

    @Enumerated(EnumType.STRING)
    @Column(name = "payment_method", nullable = false, length = 20)
    PaymentMethod paymentMethod;

    @Enumerated(EnumType.STRING)
    @Column(name = "booking_status", nullable = false, length = 20)
    BookingStatus bookingStatus;

    @Column(name = "cancellation_reason", columnDefinition = "TEXT")
    String cancellationReason;

    @OneToMany(mappedBy = "booking", fetch = FetchType.LAZY)
    List<BookingTraveler> travelers;
}


