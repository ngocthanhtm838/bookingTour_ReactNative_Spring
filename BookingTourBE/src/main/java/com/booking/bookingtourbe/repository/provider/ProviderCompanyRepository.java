package com.booking.bookingtourbe.repository.provider;

import com.booking.bookingtourbe.domain.provider.ProviderCompany;
import java.util.Optional;
import java.util.UUID;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface ProviderCompanyRepository extends JpaRepository<ProviderCompany, UUID> {
    Optional<ProviderCompany> findByProviderId(UUID providerId);
}


