package com.booking.bookingtourbe.repository.taxonomy;

import com.booking.bookingtourbe.domain.taxonomy.Category;
import java.util.UUID;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import java.util.List;

@Repository
public interface CategoryRepository extends JpaRepository<Category, UUID> {
    boolean existsByCategoryId(UUID categoryId);

    List<Category> findByIsDeletedFalse();

    Page<Category> findByIsDeletedFalse(Pageable pageable);
}


