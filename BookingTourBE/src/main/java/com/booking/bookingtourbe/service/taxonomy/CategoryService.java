package com.booking.bookingtourbe.service.taxonomy;

import com.booking.bookingtourbe.dto.taxonomy.CategoryItemResponse;
import com.booking.bookingtourbe.mapper.CategoryMapper;
import com.booking.bookingtourbe.repository.taxonomy.CategoryRepository;
import java.util.List;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
public class CategoryService {

    private final CategoryRepository categoryRepository;
    private final CategoryMapper categoryMapper;

    public CategoryService(CategoryRepository categoryRepository, CategoryMapper categoryMapper) {
        this.categoryRepository = categoryRepository;
        this.categoryMapper = categoryMapper;
    }

    @Transactional(readOnly = true)
    public List<CategoryItemResponse> listAll() {
        // loại danh mục đã xoá mềm
        return categoryRepository.findByIsDeletedFalse().stream().map(categoryMapper::toItem).toList();
    }
}


