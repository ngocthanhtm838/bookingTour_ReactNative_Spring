package com.booking.bookingtourbe.domain.taxonomy;

import com.booking.bookingtourbe.domain.base.BaseSoftDeleteEntity;
import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.Table;
import java.util.UUID;
import lombok.Getter;
import lombok.Setter;
import lombok.experimental.FieldDefaults;
import lombok.AccessLevel;
import org.hibernate.annotations.SQLDelete;
import org.hibernate.annotations.Where;

@Getter
@Setter
@Entity
@Table(name = "destinations")
@SQLDelete(sql = "UPDATE destinations SET is_deleted = true, deleted_at = CURRENT_TIMESTAMP WHERE destination_id = ?")
@Where(clause = "is_deleted = false")
@FieldDefaults(level = AccessLevel.PRIVATE)
public class Destination extends BaseSoftDeleteEntity {

    @Id
    @GeneratedValue(strategy = GenerationType.UUID)
    @Column(name = "destination_id", nullable = false, updatable = false, unique = true)
    UUID destinationId;

    @Column(name = "name", nullable = false, unique = true, length = 100)
    String name;

    @Column(name = "image_url", length = 255)
    String imageUrl;
}


