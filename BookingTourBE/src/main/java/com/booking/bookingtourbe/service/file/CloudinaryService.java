package com.booking.bookingtourbe.service.file;

import com.cloudinary.Cloudinary;
import com.cloudinary.utils.ObjectUtils;
import java.io.IOException;
import java.util.Map;
import org.springframework.stereotype.Service;
import org.springframework.web.multipart.MultipartFile;
import org.springframework.beans.factory.annotation.Value;
import  java.util.*;
import java.util.stream.Collectors;

@Service
public class CloudinaryService {

	private final Cloudinary cloudinary;
    private final long maxSizeBytes;
    private final Set<String> allowedContentTypes;

	public CloudinaryService(Cloudinary cloudinary,
            @Value("${file.upload.avatar.max-size-bytes}") long maxSizeBytes,
            @Value("${file.upload.avatar.allowed-content-types}") String allowedContentTypesCsv) {
		this.cloudinary = cloudinary;
        this.maxSizeBytes = maxSizeBytes;
        this.allowedContentTypes = Arrays.stream(allowedContentTypesCsv.split(",")).map(String::trim).collect(Collectors.toSet());
	}

	public String uploadImage(MultipartFile file, String folder) {
		try {
            if (file == null || file.isEmpty()) {
                throw new IllegalArgumentException("File không hợp lệ");
            }
            if (file.getSize() > maxSizeBytes) {
                throw new IllegalArgumentException("Kích thước ảnh vượt quá giới hạn");
            }
            String contentType = file.getContentType();
            if (contentType == null || !allowedContentTypes.contains(contentType)) {
                throw new IllegalArgumentException("Định dạng ảnh không được hỗ trợ");
            }
			Map<?, ?> result = cloudinary.uploader().upload(file.getBytes(), ObjectUtils.asMap(
				"resource_type", "image",
				"folder", folder
			));
			return (String) result.get("secure_url");
		} catch (IOException e) {
			throw new RuntimeException("Upload ảnh thất bại", e);
		}
	}
}


