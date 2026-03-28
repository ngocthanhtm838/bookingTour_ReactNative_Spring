package com.booking.bookingtourbe.repository.user;

import com.booking.bookingtourbe.domain.user.User;
import java.util.Optional;
import java.util.UUID;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.repository.query.Param;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import org.springframework.data.jpa.repository.Query;

@Repository
public interface UserRepository extends JpaRepository<User, UUID> {
	Optional<User> findByEmail(String email);
	Optional<User> findByUsername(String username);
	Optional<User> findByPhoneNumber(String phoneNumber);
	boolean existsByEmail(String email);
	boolean existsByUsername(String username);

	@Query("select u from User u where u.role <> com.booking.bookingtourbe.domain.enums.UserRole.ADMIN and u.isDeleted = false")
	Page<User> findAllExcludeAdmin(Pageable pageable);

    @Query("select u from User u where u.role <> com.booking.bookingtourbe.domain.enums.UserRole.ADMIN and u.isDeleted = false and (:active is null or u.isActive = :active) and (coalesce(:kw,'') = '' or lower(u.username) like lower(concat('%',:kw,'%')) or lower(u.email) like lower(concat('%',:kw,'%')) or lower(u.fullName) like lower(concat('%',:kw,'%')) or u.phoneNumber like concat('%',:kw,'%'))")
    Page<User> searchExcludeAdmin(@Param("kw") String keyword, @Param("active") Boolean active, Pageable pageable);
}


