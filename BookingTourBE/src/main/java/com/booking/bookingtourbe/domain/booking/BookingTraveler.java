package com.booking.bookingtourbe.domain.booking;

import com.booking.bookingtourbe.domain.base.BaseSoftDeleteEntity;
import com.booking.bookingtourbe.domain.enums.BookingTravelerType;
import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.EnumType;
import jakarta.persistence.Enumerated;
import jakarta.persistence.FetchType;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.JoinColumn;
import jakarta.persistence.ManyToOne;
import jakarta.persistence.Table;
import java.time.LocalDate;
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
@Table(name = "booking_travelers")
@SQLDelete(sql = "UPDATE booking_travelers SET is_deleted = true, deleted_at = CURRENT_TIMESTAMP WHERE traveler_id = ?")
@Where(clause = "is_deleted = false")
@FieldDefaults(level = AccessLevel.PRIVATE)
public class BookingTraveler extends BaseSoftDeleteEntity {

    @Id
    @GeneratedValue(strategy = GenerationType.UUID)
    @Column(name = "traveler_id", nullable = false, updatable = false, unique = true)
    UUID travelerId;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "booking_id", nullable = false)
    @NotFound(action = NotFoundAction.IGNORE)
    Booking booking;

    @Column(name = "full_name", nullable = false, length = 100)
    String fullName;

    @Column(name = "date_of_birth")
    LocalDate dateOfBirth;

    @Enumerated(EnumType.STRING)
    @Column(name = "type", nullable = false, length = 10)
    BookingTravelerType type;
}


