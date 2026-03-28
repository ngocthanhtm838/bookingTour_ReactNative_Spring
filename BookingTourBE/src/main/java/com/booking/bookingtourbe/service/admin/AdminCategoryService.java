package com.booking.bookingtourbe.service.admin;

import com.booking.bookingtourbe.domain.taxonomy.Category;
import com.booking.bookingtourbe.dto.taxonomy.CategoryItemResponse;
import com.booking.bookingtourbe.dto.taxonomy.CategoryUpsertRequest;
import com.booking.bookingtourbe.exception.BusinessException;
import com.booking.bookingtourbe.exception.ErrorCode;
import com.booking.bookingtourbe.mapper.CategoryMapper;
import com.booking.bookingtourbe.repository.taxonomy.CategoryRepository;
import com.booking.bookingtourbe.service.file.CloudinaryService;
import java.util.UUID;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.multipart.MultipartFile;

@Service
public class AdminCategoryService {

    private final CategoryRepository categoryRepository;
    private final CategoryMapper categoryMapper;
    private final CloudinaryService cloudinaryService;

    public AdminCategoryService(CategoryRepository categoryRepository, CategoryMapper categoryMapper, CloudinaryService cloudinaryService) {
        this.categoryRepository = categoryRepository;
        this.categoryMapper = categoryMapper;
        this.cloudinaryService = cloudinaryService;
    }

    @Transactional(readOnly = true)
    public Page<CategoryItemResponse> list(int page, int size) {
        Pageable pageable = PageRequest.of(Math.max(0, page), Math.max(1, size));
        return categoryRepository.findByIsDeletedFalse(pageable).map(categoryMapper::toItem);
    }

    @Transactional(readOnly = true)
    public CategoryItemResponse get(UUID id) {
        Category c = categoryRepository.findById(id)
            .orElseThrow(() -> new BusinessException(ErrorCode.RESOURCE_NOT_FOUND, "Không tìm thấy danh mục"));
        return categoryMapper.toItem(c);
    }

    @Transactional
    public CategoryItemResponse create(CategoryUpsertRequest request, MultipartFile icon) {
        if (icon != null && !icon.isEmpty()) {
            String url = cloudinaryService.uploadImage(icon, "category-icons");
            request.setIconUrl(url);
        }
        Category c = new Category();
        c.setName(request.getName());
        c.setIconUrl(request.getIconUrl());
        c = categoryRepository.save(c);
        return categoryMapper.toItem(c);
    }

    @Transactional
    public CategoryItemResponse update(UUID id, CategoryUpsertRequest request, MultipartFile icon) {
        Category c = categoryRepository.findById(id)
            .orElseThrow(() -> new BusinessException(ErrorCode.RESOURCE_NOT_FOUND, "Không tìm thấy danh mục"));
        if (icon != null && !icon.isEmpty()) {
            String url = cloudinaryService.uploadImage(icon, "category-icons");
            request.setIconUrl(url);
        }
        if (request.getName() != null) c.setName(request.getName());
        if (request.getIconUrl() != null) c.setIconUrl(request.getIconUrl());
        c = categoryRepository.save(c);
        return categoryMapper.toItem(c);
    }

    @Transactional
    public void delete(UUID id) {
        Category c = categoryRepository.findById(id)
            .orElseThrow(() -> new BusinessException(ErrorCode.RESOURCE_NOT_FOUND, "Không tìm thấy danh mục"));
        categoryRepository.delete(c); // @SQLDelete => soft-delete
    }
}


