-- Seed Categories
INSERT INTO categories (category_id, name, icon_url, created_at, updated_at, is_deleted)
VALUES
  (UUID_TO_BIN('11111111-1111-1111-1111-111111111111'), 'Biển đảo', NULL, NOW(), NOW(), FALSE),
  (UUID_TO_BIN('22222222-2222-2222-2222-222222222222'), 'Núi rừng', NULL, NOW(), NOW(), FALSE),
  (UUID_TO_BIN('33333333-3333-3333-3333-333333333333'), 'Thành phố', NULL, NOW(), NOW(), FALSE)
ON DUPLICATE KEY UPDATE name = VALUES(name);

-- Provider: dùng user provider có sẵn, KHÔNG seed user
SET @provider := 0xe493eb4c01024269a28828434cd0cb1f;

-- Upsert provider_companies với provider_id đã biết (chỉ khi user tồn tại)
INSERT INTO provider_companies (
  provider_id, company_name, company_logo_url, bank_name, bank_account_number, created_at, updated_at, is_deleted
)
SELECT @provider, 'Công ty Du lịch ABC', NULL, NULL, NULL, NOW(), NOW(), FALSE
WHERE EXISTS (SELECT 1 FROM users WHERE user_id = @provider)
ON DUPLICATE KEY UPDATE company_name = VALUES(company_name);

-- Chỉ seed tours nếu có sẵn @provider
INSERT INTO tours (
  tour_id, provider_id, category_id, name, description, price_adult, price_child, duration_days, departure_place, rating_average, status, created_at, updated_at, is_deleted
)
SELECT UUID_TO_BIN('bbbbbbbb-bbbb-bbbb-bbbb-bbbbbbbbbbbb'), @provider, UUID_TO_BIN('11111111-1111-1111-1111-111111111111'),
   'Phú Quốc 3N2Đ', 'Tour nghỉ dưỡng biển đảo Phú Quốc', 5990000, 3990000, 3, 'TP.HCM', 0.0, 'ACTIVE', NOW(), NOW(), FALSE
WHERE EXISTS (SELECT 1 FROM provider_companies WHERE provider_id = @provider)
ON DUPLICATE KEY UPDATE name = VALUES(name);

INSERT INTO tours (
  tour_id, provider_id, category_id, name, description, price_adult, price_child, duration_days, departure_place, rating_average, status, created_at, updated_at, is_deleted
)
SELECT UUID_TO_BIN('cccccccc-cccc-cccc-cccc-cccccccccccc'), @provider, UUID_TO_BIN('22222222-2222-2222-2222-222222222222'),
   'Fansipan Sapa 2N1Đ', 'Trải nghiệm đỉnh Fansipan hùng vĩ', 3290000, 2290000, 2, 'Hà Nội', 0.0, 'ACTIVE', NOW(), NOW(), FALSE
WHERE EXISTS (SELECT 1 FROM provider_companies WHERE provider_id = @provider)
ON DUPLICATE KEY UPDATE name = VALUES(name);

INSERT INTO tours (
  tour_id, provider_id, category_id, name, description, price_adult, price_child, duration_days, departure_place, rating_average, status, created_at, updated_at, is_deleted
)
SELECT UUID_TO_BIN('dddddddd-dddd-dddd-dddd-dddddddddddd'), @provider, UUID_TO_BIN('33333333-3333-3333-3333-333333333333'),
   'Đà Nẵng - Hội An 4N3Đ', 'Khám phá thành phố biển và phố cổ', 4590000, 3090000, 4, 'TP.HCM', 0.0, 'ACTIVE', NOW(), NOW(), FALSE
WHERE EXISTS (SELECT 1 FROM provider_companies WHERE provider_id = @provider)
ON DUPLICATE KEY UPDATE name = VALUES(name);

INSERT INTO tour_images (image_id, tour_id, image_url, created_at, updated_at, is_deleted)
SELECT UUID_TO_BIN('e1111111-1111-1111-1111-111111111111'), UUID_TO_BIN('bbbbbbbb-bbbb-bbbb-bbbb-bbbbbbbbbbbb'), 'https://source.unsplash.com/800x600/?phuquoc,beach', NOW(), NOW(), FALSE
WHERE EXISTS (SELECT 1 FROM tours WHERE tour_id = UUID_TO_BIN('bbbbbbbb-bbbb-bbbb-bbbb-bbbbbbbbbbbb'))
ON DUPLICATE KEY UPDATE image_url = VALUES(image_url);

INSERT INTO tour_images (image_id, tour_id, image_url, created_at, updated_at, is_deleted)
SELECT UUID_TO_BIN('e2222222-2222-2222-2222-222222222222'), UUID_TO_BIN('bbbbbbbb-bbbb-bbbb-bbbb-bbbbbbbbbbbb'), 'https://source.unsplash.com/800x600/?island,sea', NOW(), NOW(), FALSE
WHERE EXISTS (SELECT 1 FROM tours WHERE tour_id = UUID_TO_BIN('bbbbbbbb-bbbb-bbbb-bbbb-bbbbbbbbbbbb'))
ON DUPLICATE KEY UPDATE image_url = VALUES(image_url);

INSERT INTO tour_images (image_id, tour_id, image_url, created_at, updated_at, is_deleted)
SELECT UUID_TO_BIN('e3333333-3333-3333-3333-333333333333'), UUID_TO_BIN('cccccccc-cccc-cccc-cccc-cccccccccccc'), 'https://source.unsplash.com/800x600/?sapa,mountain', NOW(), NOW(), FALSE
WHERE EXISTS (SELECT 1 FROM tours WHERE tour_id = UUID_TO_BIN('cccccccc-cccc-cccc-cccc-cccccccccccc'))
ON DUPLICATE KEY UPDATE image_url = VALUES(image_url);

INSERT INTO tour_images (image_id, tour_id, image_url, created_at, updated_at, is_deleted)
SELECT UUID_TO_BIN('e4444444-4444-4444-4444-444444444444'), UUID_TO_BIN('cccccccc-cccc-cccc-cccc-cccccccccccc'), 'https://source.unsplash.com/800x600/?fansipan,peak', NOW(), NOW(), FALSE
WHERE EXISTS (SELECT 1 FROM tours WHERE tour_id = UUID_TO_BIN('cccccccc-cccc-cccc-cccc-cccccccccccc'))
ON DUPLICATE KEY UPDATE image_url = VALUES(image_url);

INSERT INTO tour_images (image_id, tour_id, image_url, created_at, updated_at, is_deleted)
SELECT UUID_TO_BIN('e5555555-5555-5555-5555-555555555555'), UUID_TO_BIN('dddddddd-dddd-dddd-dddd-dddddddddddd'), 'https://source.unsplash.com/800x600/?danang,city', NOW(), NOW(), FALSE
WHERE EXISTS (SELECT 1 FROM tours WHERE tour_id = UUID_TO_BIN('dddddddd-dddd-dddd-dddd-dddddddddddd'))
ON DUPLICATE KEY UPDATE image_url = VALUES(image_url);

INSERT INTO tour_images (image_id, tour_id, image_url, created_at, updated_at, is_deleted)
SELECT UUID_TO_BIN('e6666666-6666-6666-6666-666666666666'), UUID_TO_BIN('dddddddd-dddd-dddd-dddd-dddddddddddd'), 'https://source.unsplash.com/800x600/?hoian,lantern', NOW(), NOW(), FALSE
WHERE EXISTS (SELECT 1 FROM tours WHERE tour_id = UUID_TO_BIN('dddddddd-dddd-dddd-dddd-dddddddddddd'))
ON DUPLICATE KEY UPDATE image_url = VALUES(image_url);


