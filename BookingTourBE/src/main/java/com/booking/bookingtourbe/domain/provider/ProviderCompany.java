package com.booking.bookingtourbe.domain.provider;

import com.booking.bookingtourbe.domain.base.BaseSoftDeleteEntity;
import com.booking.bookingtourbe.domain.user.User;
import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.FetchType;
import jakarta.persistence.Id;
import jakarta.persistence.JoinColumn;
import jakarta.persistence.MapsId;
import jakarta.persistence.OneToOne;
import jakarta.persistence.Table;
import java.util.UUID;
import lombok.Getter;
import lombok.Setter;
import lombok.experimental.FieldDefaults;
import lombok.AccessLevel;
import org.hibernate.annotations.SQLDelete;
import org.hibernate.annotations.Where;
import org.hibernate.annotations.NotFound;
import org.hibernate.annotations.NotFoundAction;

@Getter
@Setter
@Entity
@Table(name = "provider_companies")
@SQLDelete(sql = "UPDATE provider_companies SET is_deleted = true, deleted_at = CURRENT_TIMESTAMP WHERE provider_id = ?")
@Where(clause = "is_deleted = false")
@FieldDefaults(level = AccessLevel.PRIVATE)
public class ProviderCompany extends BaseSoftDeleteEntity {

    @Id
    @Column(name = "provider_id", nullable = false, updatable = false, unique = true)
    UUID providerId;

    @OneToOne(fetch = FetchType.LAZY)
    @MapsId
    @JoinColumn(name = "provider_id")
    @NotFound(action = NotFoundAction.IGNORE)
    User user;

    @Column(name = "company_name", nullable = false, length = 100)
    String companyName;

    @Column(name = "company_logo_url", length = 255)
    String companyLogoUrl;

    @Column(name = "bank_name", length = 50)
    String bankName;

    @Column(name = "bank_account_number", length = 20)
    String bankAccountNumber;
}


