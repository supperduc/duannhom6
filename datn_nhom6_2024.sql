-- phpMyAdmin SQL Dump
-- version 5.2.1
-- https://www.phpmyadmin.net/
--
-- Máy chủ: 127.0.0.1
<<<<<<< HEAD
-- Thời gian đã tạo: Th10 03, 2024 lúc 03:27 AM
=======
-- Thời gian đã tạo: Th10 23, 2024 lúc 05:48 PM
>>>>>>> a732303a31819f04be6bd3d74026a9e84e113f87
-- Phiên bản máy phục vụ: 10.4.32-MariaDB
-- Phiên bản PHP: 8.2.12

SET SQL_MODE = "NO_AUTO_VALUE_ON_ZERO";
START TRANSACTION;
SET time_zone = "+00:00";


/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!40101 SET NAMES utf8mb4 */;

--
-- Cơ sở dữ liệu: `datn_nhom6_2024`
--

-- --------------------------------------------------------

--
-- Cấu trúc bảng cho bảng `bonuts_points`
--

CREATE TABLE `bonuts_points` (
  `id` bigint(20) UNSIGNED NOT NULL,
  `user_id` bigint(20) UNSIGNED DEFAULT NULL,
  `total_points` int(11) NOT NULL,
  `purchase_point` int(11) DEFAULT NULL,
  `star_point` int(11) DEFAULT NULL,
  `created_at` timestamp NULL DEFAULT NULL,
<<<<<<< HEAD
  `updated_at` timestamp NULL DEFAULT NULL,
  `deleted_at` timestamp NULL DEFAULT NULL
=======
  `updated_at` timestamp NULL DEFAULT NULL
>>>>>>> a732303a31819f04be6bd3d74026a9e84e113f87
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Đang đổ dữ liệu cho bảng `bonuts_points`
--

<<<<<<< HEAD
INSERT INTO `bonuts_points` (`id`, `user_id`, `total_points`, `purchase_point`, `star_point`, `created_at`, `updated_at`, `deleted_at`) VALUES
(2, 3, 460, 400, 60, '2024-10-22 09:37:44', '2024-10-26 19:51:44', NULL),
(3, 2, 388, 441, 7, '2024-10-22 09:37:44', '2024-10-22 09:37:44', NULL),
(4, 5, 305, 172, 75, '2024-10-22 09:37:44', '2024-10-22 09:37:44', NULL),
(5, 4, 414, 288, 33, '2024-10-22 09:37:44', '2024-10-22 09:37:44', NULL),
(6, 4, 870, 198, 31, '2024-10-22 09:37:44', '2024-10-22 09:37:44', NULL),
(7, 4, 477, 350, 9, '2024-10-22 09:52:37', '2024-10-22 09:52:37', NULL),
(8, 5, 777, 466, 19, '2024-10-22 09:52:37', '2024-10-22 09:52:37', NULL),
(9, 2, 679, 163, 40, '2024-10-22 09:52:37', '2024-10-22 09:52:37', NULL),
(10, 2, 684, 271, 47, '2024-10-22 09:52:37', '2024-10-22 09:52:37', NULL),
(11, NULL, 796, 221, 97, '2024-10-22 09:52:37', '2024-10-22 09:52:37', NULL),
(12, 5, 854, 479, 24, '2024-10-22 09:54:10', '2024-10-22 09:54:10', NULL),
(13, NULL, 277, 375, 59, '2024-10-22 09:54:10', '2024-10-22 09:54:10', NULL),
(14, 4, 201, 206, 7, '2024-10-22 09:54:10', '2024-10-26 19:03:29', NULL),
(15, 5, 738, 391, 44, '2024-10-22 09:54:10', '2024-10-26 19:04:00', NULL);
=======
INSERT INTO `bonuts_points` (`id`, `user_id`, `total_points`, `purchase_point`, `star_point`, `created_at`, `updated_at`) VALUES
(2, 3, 816, 324, 81, '2024-10-22 09:37:44', '2024-10-22 09:37:44'),
(3, 2, 388, 441, 7, '2024-10-22 09:37:44', '2024-10-22 09:37:44'),
(4, 5, 305, 172, 75, '2024-10-22 09:37:44', '2024-10-22 09:37:44'),
(5, 4, 414, 288, 33, '2024-10-22 09:37:44', '2024-10-22 09:37:44'),
(6, 4, 870, 198, 31, '2024-10-22 09:37:44', '2024-10-22 09:37:44'),
(7, 4, 477, 350, 9, '2024-10-22 09:52:37', '2024-10-22 09:52:37'),
(8, 5, 777, 466, 19, '2024-10-22 09:52:37', '2024-10-22 09:52:37'),
(9, 2, 679, 163, 40, '2024-10-22 09:52:37', '2024-10-22 09:52:37'),
(10, 2, 684, 271, 47, '2024-10-22 09:52:37', '2024-10-22 09:52:37'),
(11, 1, 796, 221, 97, '2024-10-22 09:52:37', '2024-10-22 09:52:37'),
(12, 5, 854, 479, 24, '2024-10-22 09:54:10', '2024-10-22 09:54:10'),
(13, 1, 277, 375, 59, '2024-10-22 09:54:10', '2024-10-22 09:54:10'),
(14, 4, 201, 206, 7, '2024-10-22 09:54:10', '2024-10-22 09:54:10'),
(15, 5, 738, 391, 44, '2024-10-22 09:54:10', '2024-10-22 09:54:10');
>>>>>>> a732303a31819f04be6bd3d74026a9e84e113f87

-- --------------------------------------------------------

--
-- Cấu trúc bảng cho bảng `brands`
--

CREATE TABLE `brands` (
  `id` bigint(20) UNSIGNED NOT NULL,
  `name` varchar(100) NOT NULL,
  `image` text NOT NULL,
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Đang đổ dữ liệu cho bảng `brands`
--

INSERT INTO `brands` (`id`, `name`, `image`, `created_at`, `updated_at`) VALUES
(1, 'Nike', 'https://icheck.com.vn/wp-content/uploads/2022/06/nhan-hieu-nike.jpg', NULL, NULL),
(2, 'Bitis', 'https://cdn-copck.nitrocdn.com/WwybsgZzWtFojdWowVAajDJCKuMAXRVm/assets/images/optimized/rev-327d879/rubicmarketing.com/wp-content/uploads/2022/12/y-nghia-logo-bitis.jpg', NULL, NULL),
(3, 'Adidas', 'https://ipleader.vn/wp-content/uploads/2019/02/5-1.jpg', NULL, NULL),
(4, 'Converse', 'https://drake.vn/image/catalog/H%C3%ACnh%20content/converse-chuck-taylor-all-star-logo-play/Converse-chuck-taylor-all-star-logo-play-7.jpg', NULL, NULL),
(5, 'Puma', 'https://img.vuahanghieu.com/unsafe/1200x0/left/top/smart/filters:quality(90)/https://admin.vuahanghieu.com/upload/news/2021/01/tim-hieu-lich-su-ra-doi-va-phat-trien-cua-thuong-hieu-puma-05012021111158.jpg', NULL, NULL),
<<<<<<< HEAD
(6, 'New Blance', 'https://mediaelly.sgp1.digitaloceanspaces.com/uploads/2021/05/09222258/nhung-dieu-thu-vi-ve-giay-new-balance.2.jpg', NULL, NULL);
=======
(6, 'New Blance', 'https://mediaelly.sgp1.digitaloceanspaces.com/uploads/2021/05/09222258/nhung-dieu-thu-vi-ve-giay-new-balance.2.jpg', NULL, NULL),
(109, 'Nike', 'https://icheck.com.vn/wp-content/uploads/2022/06/nhan-hieu-nike.jpg', NULL, NULL),
(110, 'Bitis', 'https://cdn-copck.nitrocdn.com/WwybsgZzWtFojdWowVAajDJCKuMAXRVm/assets/images/optimized/rev-327d879/rubicmarketing.com/wp-content/uploads/2022/12/y-nghia-logo-bitis.jpg', NULL, NULL),
(111, 'Adidas', 'https://ipleader.vn/wp-content/uploads/2019/02/5-1.jpg', NULL, NULL),
(112, 'Converse', 'https://drake.vn/image/catalog/H%C3%ACnh%20content/converse-chuck-taylor-all-star-logo-play/Converse-chuck-taylor-all-star-logo-play-7.jpg', NULL, NULL),
(113, 'Puma', 'https://img.vuahanghieu.com/unsafe/1200x0/left/top/smart/filters:quality(90)/https://admin.vuahanghieu.com/upload/news/2021/01/tim-hieu-lich-su-ra-doi-va-phat-trien-cua-thuong-hieu-puma-05012021111158.jpg', NULL, NULL),
(114, 'New Blance', 'https://mediaelly.sgp1.digitaloceanspaces.com/uploads/2021/05/09222258/nhung-dieu-thu-vi-ve-giay-new-balance.2.jpg', NULL, NULL),
(115, 'Nike', 'https://icheck.com.vn/wp-content/uploads/2022/06/nhan-hieu-nike.jpg', NULL, NULL),
(116, 'Bitis', 'https://cdn-copck.nitrocdn.com/WwybsgZzWtFojdWowVAajDJCKuMAXRVm/assets/images/optimized/rev-327d879/rubicmarketing.com/wp-content/uploads/2022/12/y-nghia-logo-bitis.jpg', NULL, NULL),
(117, 'Adidas', 'https://ipleader.vn/wp-content/uploads/2019/02/5-1.jpg', NULL, NULL);
>>>>>>> a732303a31819f04be6bd3d74026a9e84e113f87

-- --------------------------------------------------------

--
-- Cấu trúc bảng cho bảng `carts`
--

CREATE TABLE `carts` (
  `id` bigint(20) UNSIGNED NOT NULL,
  `user_id` bigint(20) UNSIGNED NOT NULL,
  `product_id` bigint(20) UNSIGNED NOT NULL,
  `variant_id` bigint(20) UNSIGNED DEFAULT NULL,
  `quantity` int(11) NOT NULL,
  `price` decimal(10,2) NOT NULL,
  `total_price` decimal(10,2) NOT NULL,
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL,
  `deleted_at` timestamp NULL DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

<<<<<<< HEAD
=======
--
-- Đang đổ dữ liệu cho bảng `carts`
--

INSERT INTO `carts` (`id`, `user_id`, `product_id`, `variant_id`, `quantity`, `price`, `total_price`, `created_at`, `updated_at`, `deleted_at`) VALUES
(2, 2, 8, NULL, 5, 6667651.92, 4519452.51, '2024-10-22 09:52:37', '2024-10-22 09:52:37', NULL),
(4, 3, 6, NULL, 4, 533960.03, 7420286.62, '2024-10-22 09:54:10', '2024-10-22 09:54:10', NULL),
(6, 3, 9, NULL, 5, 3141461.98, 3311397.54, '2024-10-22 09:59:25', '2024-10-22 09:59:25', NULL),
(7, 2, 7, NULL, 3, 6615819.90, 5853458.58, '2024-10-22 09:59:25', '2024-10-22 09:59:25', NULL),
(8, 3, 7, NULL, 6, 8203232.61, 8293063.76, '2024-10-22 09:59:25', '2024-10-22 09:59:25', NULL),
(9, 1, 1, NULL, 1, 619153.20, 3207090.14, '2024-10-22 09:59:25', '2024-10-22 09:59:25', NULL),
(11, 3, 4, 21, 3, 2441376.38, 3145227.69, '2024-10-22 10:04:04', '2024-10-22 10:04:04', NULL),
(12, 2, 7, 23, 1, 5838919.15, 2638970.73, '2024-10-22 10:04:04', '2024-10-22 10:04:04', NULL),
(13, 5, 5, 21, 8, 1839772.15, 406919.07, '2024-10-22 10:04:04', '2024-10-22 10:04:04', NULL),
(14, 4, 8, 27, 6, 2498560.71, 5909197.34, '2024-10-22 10:04:04', '2024-10-22 10:04:04', NULL),
(15, 4, 5, NULL, 1, 5389448.34, 1435211.00, '2024-10-22 10:04:04', '2024-10-22 10:04:04', NULL),
(16, 1, 5, NULL, 7, 5730160.79, 6653051.62, '2024-10-22 10:05:38', '2024-10-22 10:05:38', NULL),
(17, 3, 6, NULL, 8, 4699007.85, 2486399.25, '2024-10-22 10:05:38', '2024-10-22 10:05:38', NULL),
(18, 5, 1, 26, 9, 2057984.70, 1390184.82, '2024-10-22 10:05:38', '2024-10-22 10:05:38', NULL),
(19, 3, 7, NULL, 1, 4199351.34, 3327755.37, '2024-10-22 10:05:38', '2024-10-22 10:05:38', NULL),
(20, 5, 3, NULL, 7, 4227754.31, 5320453.40, '2024-10-22 10:05:38', '2024-10-22 10:05:38', NULL);

>>>>>>> a732303a31819f04be6bd3d74026a9e84e113f87
-- --------------------------------------------------------

--
-- Cấu trúc bảng cho bảng `categories`
--

CREATE TABLE `categories` (
  `id` bigint(20) UNSIGNED NOT NULL,
  `name` varchar(100) NOT NULL,
<<<<<<< HEAD
  `slug` varchar(100) DEFAULT NULL,
=======
>>>>>>> a732303a31819f04be6bd3d74026a9e84e113f87
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Đang đổ dữ liệu cho bảng `categories`
--

<<<<<<< HEAD
INSERT INTO `categories` (`id`, `name`, `slug`, `created_at`, `updated_at`) VALUES
(1, 'Giày chạy bộ', 'Giay-chay-bo', NULL, NULL),
(2, 'Giày đá bóng', 'Giay-da-bong', NULL, NULL),
(3, 'Giày thời trang', 'Giay-thoi-trang', NULL, NULL),
(4, 'Giày bóng rổ', 'Giay-bong-ro', NULL, NULL),
(5, 'Giày leo núi', 'Giay-leo-nui', NULL, NULL);
=======
INSERT INTO `categories` (`id`, `name`, `created_at`, `updated_at`) VALUES
(1, 'Giày chạy bộ', NULL, NULL),
(2, 'Giày đá bóng', NULL, NULL),
(3, 'Giày thời trang', NULL, NULL),
(4, 'Giày bóng rổ', NULL, NULL),
(5, 'Giày leo núi', NULL, NULL);

-- --------------------------------------------------------

--
-- Cấu trúc bảng cho bảng `colors`
--

CREATE TABLE `colors` (
  `id` bigint(20) UNSIGNED NOT NULL,
  `name` varchar(100) NOT NULL,
  `color_code` varchar(10) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Đang đổ dữ liệu cho bảng `colors`
--

INSERT INTO `colors` (`id`, `name`, `color_code`) VALUES
(1, 'Black', '#000000'),
(2, 'White', '#FFFFFF'),
(3, 'Red', '#FF0000'),
(4, 'Blue', '#0000FF'),
(5, 'Green', '#008000'),
(6, 'Yellow', '#FFFF00'),
(7, 'Orange', '#FFA500'),
(8, 'Purple', '#800080'),
(9, 'Pink', '#FFC0CB'),
(10, 'Gray', '#808080');
>>>>>>> a732303a31819f04be6bd3d74026a9e84e113f87

-- --------------------------------------------------------

--
-- Cấu trúc bảng cho bảng `failed_jobs`
--

CREATE TABLE `failed_jobs` (
  `id` bigint(20) UNSIGNED NOT NULL,
  `uuid` varchar(255) NOT NULL,
  `connection` text NOT NULL,
  `queue` text NOT NULL,
  `payload` longtext NOT NULL,
  `exception` longtext NOT NULL,
  `failed_at` timestamp NOT NULL DEFAULT current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- --------------------------------------------------------

--
-- Cấu trúc bảng cho bảng `favourite_products`
--

CREATE TABLE `favourite_products` (
  `id` bigint(20) UNSIGNED NOT NULL,
  `user_id` bigint(20) UNSIGNED DEFAULT NULL,
  `product_id` bigint(20) UNSIGNED DEFAULT NULL,
  `created_at` timestamp NULL DEFAULT NULL,
<<<<<<< HEAD
  `updated_at` timestamp NULL DEFAULT NULL,
  `deleted_at` timestamp NULL DEFAULT NULL
=======
  `updated_at` timestamp NULL DEFAULT NULL
>>>>>>> a732303a31819f04be6bd3d74026a9e84e113f87
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Đang đổ dữ liệu cho bảng `favourite_products`
--

<<<<<<< HEAD
INSERT INTO `favourite_products` (`id`, `user_id`, `product_id`, `created_at`, `updated_at`, `deleted_at`) VALUES
(1, NULL, NULL, '2024-10-22 10:04:04', '2024-10-26 20:12:37', NULL),
(2, NULL, NULL, '2024-10-22 10:04:04', '2024-10-22 10:04:04', NULL),
(3, NULL, NULL, '2024-10-22 10:04:04', '2024-10-22 10:04:04', NULL),
(4, NULL, NULL, '2024-10-22 10:04:04', '2024-10-22 10:04:04', NULL),
(5, 3, NULL, '2024-10-22 10:04:04', '2024-10-22 10:04:04', NULL),
(6, 2, NULL, '2024-10-22 10:04:04', '2024-10-22 10:04:04', NULL),
(7, NULL, NULL, '2024-10-22 10:04:04', '2024-10-22 10:04:04', NULL),
(8, 5, NULL, '2024-10-22 10:04:04', '2024-10-22 10:04:04', NULL),
(9, 5, NULL, '2024-10-22 10:04:04', '2024-10-22 10:04:04', NULL),
(10, 4, NULL, '2024-10-22 10:04:04', '2024-10-22 10:04:04', NULL);
=======
INSERT INTO `favourite_products` (`id`, `user_id`, `product_id`, `created_at`, `updated_at`) VALUES
(1, 1, 1, '2024-10-22 10:04:04', '2024-10-22 10:04:04'),
(2, 1, 7, '2024-10-22 10:04:04', '2024-10-22 10:04:04'),
(3, 1, 1, '2024-10-22 10:04:04', '2024-10-22 10:04:04'),
(4, 1, 9, '2024-10-22 10:04:04', '2024-10-22 10:04:04'),
(5, 3, 6, '2024-10-22 10:04:04', '2024-10-22 10:04:04'),
(6, 2, 5, '2024-10-22 10:04:04', '2024-10-22 10:04:04'),
(7, 1, 2, '2024-10-22 10:04:04', '2024-10-22 10:04:04'),
(8, 5, 9, '2024-10-22 10:04:04', '2024-10-22 10:04:04'),
(9, 5, 8, '2024-10-22 10:04:04', '2024-10-22 10:04:04'),
(10, 4, 6, '2024-10-22 10:04:04', '2024-10-22 10:04:04');
>>>>>>> a732303a31819f04be6bd3d74026a9e84e113f87

-- --------------------------------------------------------

--
-- Cấu trúc bảng cho bảng `inventories`
--

CREATE TABLE `inventories` (
  `id` bigint(20) UNSIGNED NOT NULL,
<<<<<<< HEAD
=======
  `location` varchar(255) NOT NULL,
  `provide_id` bigint(20) UNSIGNED DEFAULT NULL,
>>>>>>> a732303a31819f04be6bd3d74026a9e84e113f87
  `product_id` bigint(20) UNSIGNED DEFAULT NULL,
  `variant_id` bigint(20) UNSIGNED DEFAULT NULL,
  `quantity` int(11) NOT NULL,
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Đang đổ dữ liệu cho bảng `inventories`
--

<<<<<<< HEAD
INSERT INTO `inventories` (`id`, `product_id`, `variant_id`, `quantity`, `created_at`, `updated_at`) VALUES
(1, NULL, 3, 5, '2024-10-29 07:03:21', '2024-10-29 07:03:21'),
(2, NULL, 5, 3, '2024-10-29 07:03:21', '2024-10-29 07:03:21'),
(3, NULL, 3, 1, '2024-10-29 07:03:21', '2024-10-29 07:03:21'),
(4, NULL, 6, 4, '2024-10-29 07:03:21', '2024-10-29 07:03:21'),
(5, NULL, 6, 4, '2024-10-29 07:03:21', '2024-10-29 07:03:21'),
(6, NULL, 8, 2, '2024-10-29 07:03:21', '2024-10-29 07:03:21'),
(7, NULL, 1, 4, '2024-10-29 07:03:21', '2024-10-29 07:03:21'),
(8, NULL, 9, 4, '2024-10-29 07:03:21', '2024-10-29 07:03:21'),
(9, NULL, 9, 5, '2024-10-29 07:03:21', '2024-10-29 07:03:21'),
(10, NULL, 7, 2, '2024-10-29 07:03:21', '2024-10-29 07:03:21');
=======
INSERT INTO `inventories` (`id`, `location`, `provide_id`, `product_id`, `variant_id`, `quantity`, `created_at`, `updated_at`) VALUES
(1, 'Expedita et aut dolores non. Dignissimos modi voluptatibus aut tempora et suscipit dolorem. Nulla qui quis tempora quidem voluptatem.', NULL, NULL, 19, 2, '2024-10-22 10:06:16', '2024-10-22 10:06:16'),
(2, 'Itaque ut velit occaecati exercitationem eum tenetur placeat. Alias velit qui consequatur delectus iusto eos. Neque eos sit et ipsa omnis enim. In aliquid corrupti magni est quo accusamus. Perferendis optio quia blanditiis et et. Est ut eius qui aliquam.', NULL, 1, 24, 10, '2024-10-22 10:06:16', '2024-10-22 10:06:16'),
(3, 'Dolore nobis blanditiis cumque assumenda. At veniam incidunt facere vel rerum qui id reprehenderit. Dolorum occaecati rerum iusto sed unde nobis. Placeat autem quia ab recusandae. Voluptates est nostrum aspernatur perferendis est.', NULL, NULL, 19, 3, '2024-10-22 10:06:16', '2024-10-22 10:06:16'),
(4, 'Quo officia est et alias omnis pariatur. Velit placeat natus autem nihil quaerat quis deleniti. Expedita non sit earum consequatur distinctio.', NULL, NULL, 22, 9, '2024-10-22 10:06:16', '2024-10-22 10:06:16'),
(5, 'Aut illo blanditiis ab nihil repellat velit. Repellendus consequatur voluptas beatae molestias accusantium. Cupiditate aut sunt maxime architecto ea et. Maxime id iure quas. Quo repellat est voluptas sit.', NULL, NULL, 27, 3, '2024-10-22 10:06:16', '2024-10-22 10:06:16'),
(6, 'Sit quisquam natus similique consequatur et reprehenderit sint. Eum explicabo architecto dignissimos omnis vitae perspiciatis.', NULL, 8, 24, 2, '2024-10-22 10:06:16', '2024-10-22 10:06:16'),
(7, 'Accusamus perferendis in ab porro dolor laudantium doloremque. Sed animi est temporibus non quam nostrum. Doloribus cumque debitis dolor quisquam similique qui et.', NULL, NULL, 26, 10, '2024-10-22 10:06:16', '2024-10-22 10:06:16'),
(8, 'Quibusdam occaecati asperiores dolores ea ut. Esse illum magni facere libero. Sed incidunt eveniet doloremque odit qui dicta itaque quos. Perferendis qui dolorem laudantium et asperiores. Dolorum quia corporis quia dolorem officiis vel.', NULL, NULL, 24, 2, '2024-10-22 10:06:16', '2024-10-22 10:06:16'),
(9, 'Qui voluptatibus laudantium laudantium quia eius qui quo. Nam et rerum aspernatur eum dolores. Aut sit quae at praesentium pariatur et doloribus numquam. Laudantium in unde ipsa aut.', NULL, NULL, 20, 3, '2024-10-22 10:06:16', '2024-10-22 10:06:16'),
(10, 'Eligendi hic saepe quia. Et quibusdam eum ratione vel eveniet nesciunt. Excepturi et expedita neque laudantium. Qui qui ea necessitatibus nemo enim. Quo est omnis quia dignissimos non molestias ut. In magni illum eius id dicta.', NULL, NULL, 21, 5, '2024-10-22 10:06:16', '2024-10-22 10:06:16');
>>>>>>> a732303a31819f04be6bd3d74026a9e84e113f87

-- --------------------------------------------------------

--
-- Cấu trúc bảng cho bảng `migrations`
--

CREATE TABLE `migrations` (
  `id` int(10) UNSIGNED NOT NULL,
  `migration` varchar(255) NOT NULL,
  `batch` int(11) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Đang đổ dữ liệu cho bảng `migrations`
--

INSERT INTO `migrations` (`id`, `migration`, `batch`) VALUES
(1, '2014_10_12_000000_create_users_table', 1),
(2, '2014_10_12_100000_create_password_reset_tokens_table', 1),
(3, '2019_08_19_000000_create_failed_jobs_table', 1),
(4, '2019_12_14_000001_create_personal_access_tokens_table', 1),
(5, '2024_10_22_012826_create_categories_table', 1),
(6, '2024_10_22_025132_create_brands_table', 2),
(7, '2024_10_22_014424_create_products_table', 3),
(8, '2024_10_22_031311_create_roles_table', 3),
(9, '2024_10_22_031924_create_galleries_table', 3),
(10, '2024_10_22_034928_create_photo_libaries_table', 3),
(11, '2024_10_22_071901_create_slides_table', 3),
(12, '2024_10_22_073733_create_favourite_products_table', 3),
(13, '2024_10_22_083755_create_colors_table', 4),
(14, '2024_10_22_084416_create_sizes_table', 5),
(15, '2024_10_22_080022_create_variant_products_table', 6),
(16, '2024_10_22_091536_create_suppliers_table', 7),
(17, '2024_10_22_085045_create_inventories_table', 8),
(18, '2024_10_22_092550_create_posts_table', 8),
(19, '2024_10_22_094619_create_post_details_table', 8),
(20, '2024_10_22_100556_create_reviews_table', 8),
(21, '2024_10_22_103137_create_bonuts_points_table', 8),
(22, '2024_10_22_134523_create_vouchers_table', 8),
(23, '2024_10_22_141513_create_vouchers_users_table', 8),
(24, '2024_10_22_142329_create_carts_table', 9),
(25, '2024_10_22_143353_create_orders_table', 9),
(26, '2024_10_22_150638_create_orders_details_table', 10),
(27, '2024_10_22_145123_create_orders_histories_table', 11),
<<<<<<< HEAD
(29, '2024_10_22_164326_add_product_id_variant_products_table', 12),
(32, '2024_10_26_063159_add_date_to_carts_table', 13),
(33, '2024_10_26_064129_add_date_to_orders_table', 14),
(35, '2024_10_26_064359_add_date_to_orders_details', 15),
(37, '2024_10_26_064608_add_date_to_orders_histories', 16),
(39, '2024_10_26_065204_add_posting_date_to_posts', 17),
(41, '2024_10_27_015334_add_delete_at_to_bonuts_points', 18),
(42, '2024_10_27_030713_add_delete_at_to_favourite_products', 19),
(43, '2024_10_27_073739_add_delete_at_to_reviews', 20),
(45, '2024_10_27_082546_create_posts_table', 21),
(47, '2024_10_28_083219_create_variant_products_table', 22),
(48, '2024_10_28_085913_create_order_item_table', 23),
(49, '2024_10_28_132539_create_carts_table', 24),
(51, '2024_10_28_134148_create_inventories_table', 25);
=======
(29, '2024_10_22_164326_add_product_id_variant_products_table', 12);
>>>>>>> a732303a31819f04be6bd3d74026a9e84e113f87

-- --------------------------------------------------------

--
-- Cấu trúc bảng cho bảng `orders`
--

CREATE TABLE `orders` (
  `id` bigint(20) UNSIGNED NOT NULL,
  `order_code` varchar(20) NOT NULL,
  `status` enum('cxn','clh','dgh','ghtc','dh') NOT NULL,
  `payment_method` enum('cod','online') NOT NULL,
  `name` varchar(100) DEFAULT NULL,
  `email` varchar(100) DEFAULT NULL,
  `phone` varchar(20) DEFAULT NULL,
  `address` varchar(255) DEFAULT NULL,
  `user_id` bigint(20) UNSIGNED DEFAULT NULL,
<<<<<<< HEAD
  `date` datetime DEFAULT NULL,
=======
>>>>>>> a732303a31819f04be6bd3d74026a9e84e113f87
  `discount_id` bigint(20) UNSIGNED DEFAULT NULL,
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Đang đổ dữ liệu cho bảng `orders`
--

<<<<<<< HEAD
INSERT INTO `orders` (`id`, `order_code`, `status`, `payment_method`, `name`, `email`, `phone`, `address`, `user_id`, `date`, `discount_id`, `created_at`, `updated_at`) VALUES
(1, 'ABC28TL', 'dgh', 'cod', 'Everardo Marquardt', 'bayer.laverna@dibbert.com', '845-245-7749', '1086 Leola Motorway Suite 265\nShieldsmouth, MA 08739-2458', NULL, NULL, NULL, '2024-10-22 10:08:11', '2024-10-22 10:08:11'),
(2, 'ABC97UZ', 'dgh', 'cod', 'Derrick Crona', 'xwolf@hotmail.com', '254.299.2723', '8629 Haley Plaza Suite 839\nVivienneshire, KY 91740', NULL, NULL, NULL, '2024-10-22 10:08:11', '2024-10-22 10:08:11'),
(5, 'ABC26YR', 'clh', 'cod', 'Dr. Clara Kuhlman', 'jacobson.hilton@yahoo.com', '985.681.3833', '6193 Albertha Union Suite 786\nSipesstad, OH 10796', 5, NULL, NULL, '2024-10-22 10:10:00', '2024-10-22 10:10:00'),
(6, 'ABC07JQ', 'cxn', 'online', 'Ashly Gerhold', 'roberto90@gaylord.com', '+1 (740) 584-9233', '5181 Torphy Bridge\nPinkieview, OR 84252-9834', 2, NULL, 1, '2024-10-22 10:10:00', '2024-10-22 10:10:00'),
(7, 'ABC00BF', 'dgh', 'online', 'Mr. Dejon Lockman DDS', 'lemuel.nikolaus@reichel.com', '+1-614-849-8688', '2182 O\'Hara Turnpike Suite 111\nDachland, TN 51886-9464', 2, NULL, NULL, '2024-10-22 10:10:00', '2024-10-22 10:10:00'),
(8, 'ABC33PP', 'clh', 'cod', 'Mr. Jackson Sanford I', 'lavern33@hermann.com', '+17065575506', '19310 Renner Mount Suite 281\nNew Isaifort, MT 28811', 3, NULL, NULL, '2024-10-22 10:10:00', '2024-10-22 10:10:00'),
(9, 'ABC33LY', 'cxn', 'cod', 'Gust Davis Jr.', 'gokeefe@hotmail.com', '(223) 205-2954', '77780 Durgan Way\nWest Athena, CA 67395', NULL, NULL, NULL, '2024-10-22 10:10:00', '2024-10-22 10:10:00'),
(10, 'ABC00WH', 'dh', 'cod', 'Bradford Kulas', 'garland.hegmann@tromp.net', '1-458-915-2188', '14033 Hertha Mountain Suite 895\nWest Emilio, VA 99794-6280', NULL, NULL, 4, '2024-10-22 10:17:20', '2024-10-22 10:17:20');
=======
INSERT INTO `orders` (`id`, `order_code`, `status`, `payment_method`, `name`, `email`, `phone`, `address`, `user_id`, `discount_id`, `created_at`, `updated_at`) VALUES
(1, 'ABC28TL', 'dgh', 'cod', 'Everardo Marquardt', 'bayer.laverna@dibbert.com', '845-245-7749', '1086 Leola Motorway Suite 265\nShieldsmouth, MA 08739-2458', NULL, NULL, '2024-10-22 10:08:11', '2024-10-22 10:08:11'),
(2, 'ABC97UZ', 'dgh', 'cod', 'Derrick Crona', 'xwolf@hotmail.com', '254.299.2723', '8629 Haley Plaza Suite 839\nVivienneshire, KY 91740', NULL, NULL, '2024-10-22 10:08:11', '2024-10-22 10:08:11'),
(3, 'ABC53MQ', 'dh', 'cod', 'Miss Kiara Smith PhD', 'hhand@herman.info', '+1-628-538-4142', '8615 Magdalen Rapid Apt. 971\nHackettmouth, MA 28202', 1, NULL, '2024-10-22 10:08:11', '2024-10-22 10:08:11'),
(5, 'ABC26YR', 'clh', 'cod', 'Dr. Clara Kuhlman', 'jacobson.hilton@yahoo.com', '985.681.3833', '6193 Albertha Union Suite 786\nSipesstad, OH 10796', 5, NULL, '2024-10-22 10:10:00', '2024-10-22 10:10:00'),
(6, 'ABC07JQ', 'cxn', 'online', 'Ashly Gerhold', 'roberto90@gaylord.com', '+1 (740) 584-9233', '5181 Torphy Bridge\nPinkieview, OR 84252-9834', 2, 1, '2024-10-22 10:10:00', '2024-10-22 10:10:00'),
(7, 'ABC00BF', 'dgh', 'online', 'Mr. Dejon Lockman DDS', 'lemuel.nikolaus@reichel.com', '+1-614-849-8688', '2182 O\'Hara Turnpike Suite 111\nDachland, TN 51886-9464', 2, NULL, '2024-10-22 10:10:00', '2024-10-22 10:10:00'),
(8, 'ABC33PP', 'clh', 'cod', 'Mr. Jackson Sanford I', 'lavern33@hermann.com', '+17065575506', '19310 Renner Mount Suite 281\nNew Isaifort, MT 28811', 3, NULL, '2024-10-22 10:10:00', '2024-10-22 10:10:00'),
(9, 'ABC33LY', 'cxn', 'cod', 'Gust Davis Jr.', 'gokeefe@hotmail.com', '(223) 205-2954', '77780 Durgan Way\nWest Athena, CA 67395', NULL, NULL, '2024-10-22 10:10:00', '2024-10-22 10:10:00'),
(10, 'ABC00WH', 'dh', 'cod', 'Bradford Kulas', 'garland.hegmann@tromp.net', '1-458-915-2188', '14033 Hertha Mountain Suite 895\nWest Emilio, VA 99794-6280', NULL, 4, '2024-10-22 10:17:20', '2024-10-22 10:17:20');
>>>>>>> a732303a31819f04be6bd3d74026a9e84e113f87

-- --------------------------------------------------------

--
<<<<<<< HEAD
-- Cấu trúc bảng cho bảng `order_items`
--

CREATE TABLE `order_items` (
  `id` bigint(20) UNSIGNED NOT NULL,
  `order_id` bigint(20) UNSIGNED DEFAULT NULL,
  `product_id` bigint(20) UNSIGNED DEFAULT NULL,
  `color` text NOT NULL,
  `size` int(11) NOT NULL,
  `price` int(11) NOT NULL,
  `quantity` int(11) NOT NULL,
  `total_price` int(11) NOT NULL,
=======
-- Cấu trúc bảng cho bảng `orders_details`
--

CREATE TABLE `orders_details` (
  `id` bigint(20) UNSIGNED NOT NULL,
  `product_name` varchar(100) NOT NULL,
  `product_variant_image` text NOT NULL,
  `import_price` int(11) NOT NULL,
  `listed_price` int(11) NOT NULL,
  `sale_price` int(11) NOT NULL,
  `quantity` int(11) NOT NULL,
  `product_id` bigint(20) UNSIGNED DEFAULT NULL,
  `variant_id` bigint(20) UNSIGNED DEFAULT NULL,
  `user_id` bigint(20) UNSIGNED DEFAULT NULL,
  `order_id` bigint(20) UNSIGNED DEFAULT NULL,
>>>>>>> a732303a31819f04be6bd3d74026a9e84e113f87
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
<<<<<<< HEAD
-- Đang đổ dữ liệu cho bảng `order_items`
--

INSERT INTO `order_items` (`id`, `order_id`, `product_id`, `color`, `size`, `price`, `quantity`, `total_price`, `created_at`, `updated_at`) VALUES
(1, 2, NULL, 'đen', 44, 50995, 8, 407960, '2024-10-28 02:11:06', '2024-10-28 02:11:06'),
(3, 2, NULL, 'trắng', 41, 50995, 8, 407960, '2024-10-28 02:11:06', '2024-10-28 02:11:06'),
(4, 1, NULL, 'đen', 36, 50995, 8, 407960, '2024-10-28 02:11:06', '2024-10-28 02:11:06');
=======
-- Đang đổ dữ liệu cho bảng `orders_details`
--

INSERT INTO `orders_details` (`id`, `product_name`, `product_variant_image`, `import_price`, `listed_price`, `sale_price`, `quantity`, `product_id`, `variant_id`, `user_id`, `order_id`, `created_at`, `updated_at`) VALUES
(4, 'illum', 'https://via.placeholder.com/640x480.png/00ccdd?text=et', 302849, 988567, 437284, 2, NULL, 26, 3, 7, '2024-10-22 10:17:20', '2024-10-22 10:17:20'),
(5, 'ipsa', 'https://via.placeholder.com/640x480.png/001144?text=magnam', 327388, 567299, 897631, 3, NULL, 19, 3, 5, '2024-10-22 10:17:20', '2024-10-22 10:17:20'),
(6, 'corrupti', 'https://via.placeholder.com/640x480.png/0077bb?text=ut', 22207, 1879612, 868216, 8, 9, 27, 2, 6, '2024-10-22 10:17:20', '2024-10-22 10:17:20'),
(7, 'nobis', 'https://via.placeholder.com/640x480.png/0011dd?text=voluptatem', 404560, 272023, 483913, 1, NULL, 24, 5, 1, '2024-10-22 10:17:20', '2024-10-22 10:17:20'),
(8, 'nostrum', 'https://via.placeholder.com/640x480.png/00ff44?text=eligendi', 574413, 1812433, 92708, 7, 4, 22, 5, 1, '2024-10-22 10:17:20', '2024-10-22 10:17:20'),
(9, 'nemo', 'https://via.placeholder.com/640x480.png/00dd66?text=pariatur', 857717, 646152, 668943, 2, 5, 24, 1, 9, '2024-10-22 10:18:54', '2024-10-22 10:18:54'),
(10, 'aut', 'https://via.placeholder.com/640x480.png/005500?text=maiores', 601603, 1715512, 610581, 9, 2, 19, 2, NULL, '2024-10-22 10:18:54', '2024-10-22 10:18:54'),
(11, 'et', 'https://via.placeholder.com/640x480.png/000077?text=sit', 641352, 821989, 811678, 1, 3, 21, 2, NULL, '2024-10-22 10:18:54', '2024-10-22 10:18:54'),
(12, 'quod', 'https://via.placeholder.com/640x480.png/00ddcc?text=perferendis', 162168, 428258, 242384, 6, NULL, 25, 4, 1, '2024-10-22 10:18:54', '2024-10-22 10:18:54'),
(13, 'itaque', 'https://via.placeholder.com/640x480.png/00aaee?text=voluptas', 997135, 1022634, 501893, 4, NULL, 25, 3, 8, '2024-10-22 10:18:54', '2024-10-22 10:18:54'),
(14, 'voluptas', 'https://via.placeholder.com/640x480.png/005577?text=voluptate', 252218, 1373075, 663562, 6, 1, 26, 4, 6, '2024-10-22 10:21:02', '2024-10-22 10:21:02'),
(15, 'ut', 'https://via.placeholder.com/640x480.png/0077aa?text=et', 122594, 30240, 624259, 5, NULL, 18, 2, 2, '2024-10-22 10:21:02', '2024-10-22 10:21:02');

-- --------------------------------------------------------

--
-- Cấu trúc bảng cho bảng `orders_histories`
--

CREATE TABLE `orders_histories` (
  `id` bigint(20) UNSIGNED NOT NULL,
  `from_status` varchar(255) NOT NULL,
  `to_status` varchar(255) NOT NULL,
  `note` text DEFAULT NULL,
  `user_id` bigint(20) UNSIGNED DEFAULT NULL,
  `bill_id` bigint(20) UNSIGNED DEFAULT NULL,
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Đang đổ dữ liệu cho bảng `orders_histories`
--

INSERT INTO `orders_histories` (`id`, `from_status`, `to_status`, `note`, `user_id`, `bill_id`, `created_at`, `updated_at`) VALUES
(2, 'sint', 'delectus', NULL, NULL, NULL, '2024-10-22 10:47:10', '2024-10-22 10:47:10'),
(3, 'sit', 'exercitationem', NULL, 1, NULL, '2024-10-22 10:47:10', '2024-10-22 10:47:10'),
(5, 'quos', 'dolores', NULL, NULL, 10, '2024-10-22 10:48:09', '2024-10-22 10:48:09'),
(6, 'et', 'inventore', NULL, 1, NULL, '2024-10-22 10:48:09', '2024-10-22 10:48:09'),
(7, 'aspernatur', 'facilis', 'Hic vitae commodi sunt quae. Aut illo et aut voluptatem velit.', NULL, NULL, '2024-10-22 10:48:09', '2024-10-22 10:48:09'),
(8, 'sint', 'voluptate', 'Ducimus nihil libero dolor et autem aut quo. Eos placeat est ratione vel. Est placeat beatae quo sit quia.', NULL, NULL, '2024-10-22 10:48:09', '2024-10-22 10:48:09'),
(9, 'asperiores', 'odit', NULL, 3, NULL, '2024-10-22 10:48:09', '2024-10-22 10:48:09');
>>>>>>> a732303a31819f04be6bd3d74026a9e84e113f87

-- --------------------------------------------------------

--
-- Cấu trúc bảng cho bảng `password_reset_tokens`
--

CREATE TABLE `password_reset_tokens` (
  `email` varchar(255) NOT NULL,
  `token` varchar(255) NOT NULL,
  `created_at` timestamp NULL DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- --------------------------------------------------------

--
-- Cấu trúc bảng cho bảng `personal_access_tokens`
--

CREATE TABLE `personal_access_tokens` (
  `id` bigint(20) UNSIGNED NOT NULL,
  `tokenable_type` varchar(255) NOT NULL,
  `tokenable_id` bigint(20) UNSIGNED NOT NULL,
  `name` varchar(255) NOT NULL,
  `token` varchar(64) NOT NULL,
  `abilities` text DEFAULT NULL,
  `last_used_at` timestamp NULL DEFAULT NULL,
  `expires_at` timestamp NULL DEFAULT NULL,
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

<<<<<<< HEAD
--
-- Đang đổ dữ liệu cho bảng `personal_access_tokens`
--

INSERT INTO `personal_access_tokens` (`id`, `tokenable_type`, `tokenable_id`, `name`, `token`, `abilities`, `last_used_at`, `expires_at`, `created_at`, `updated_at`) VALUES
(1, 'App\\Models\\User', 13, 'API Token', '95849aad45cd985148336ee0a92c8a3d4448a6af27e8a0041c9bfd5797ac8b78', '[\"*\"]', NULL, NULL, '2024-10-29 07:42:56', '2024-10-29 07:42:56'),
(2, 'App\\Models\\User', 13, 'API Token', '53cfa184a6dd74d2effffab0b5c7af81da4df2953e165d4d13d09aa8a1452d5b', '[\"*\"]', NULL, NULL, '2024-10-29 07:48:07', '2024-10-29 07:48:07'),
(3, 'App\\Models\\User', 13, 'API Token', '7e218bba1c353707f202b7dd6a45af2e5ffdf11ce022388169078233bfffce53', '[\"*\"]', NULL, NULL, '2024-10-29 07:49:30', '2024-10-29 07:49:30'),
(4, 'App\\Models\\User', 13, 'API Token', '9087903d8a8033cdfc7765a939ce0dadae8d678ffdd33e4dc33d448f63457eed', '[\"*\"]', NULL, NULL, '2024-10-29 07:58:55', '2024-10-29 07:58:55');
=======
-- --------------------------------------------------------

--
-- Cấu trúc bảng cho bảng `photo_libaries`
--

CREATE TABLE `photo_libaries` (
  `id` bigint(20) UNSIGNED NOT NULL,
  `path` text NOT NULL,
  `order` int(11) NOT NULL DEFAULT 1,
  `type` enum('image','video') NOT NULL,
  `product_id` bigint(20) UNSIGNED DEFAULT NULL,
  `slide_id` int(11) NOT NULL,
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Đang đổ dữ liệu cho bảng `photo_libaries`
--

INSERT INTO `photo_libaries` (`id`, `path`, `order`, `type`, `product_id`, `slide_id`, `created_at`, `updated_at`) VALUES
(4, 'https://via.placeholder.com/640x480.png/002288?text=products+sint', 1, 'image', 5, 5, '2024-10-22 10:21:22', '2024-10-22 10:21:22'),
(5, 'https://via.placeholder.com/640x480.png/0011aa?text=products+qui', 1, 'image', 10, 1, '2024-10-22 10:21:22', '2024-10-22 10:21:22'),
(6, 'https://via.placeholder.com/640x480.png/009955?text=products+quam', 1, 'image', 5, 1, '2024-10-22 10:21:22', '2024-10-22 10:21:22'),
(7, 'https://via.placeholder.com/640x480.png/00cc55?text=products+temporibus', 1, 'video', 1, 1, '2024-10-22 10:21:22', '2024-10-22 10:21:22'),
(8, 'https://via.placeholder.com/640x480.png/006633?text=products+aut', 1, 'image', 4, 4, '2024-10-22 10:21:22', '2024-10-22 10:21:22'),
(9, 'https://via.placeholder.com/640x480.png/004411?text=products+quisquam', 1, 'video', 5, 4, '2024-10-22 10:21:22', '2024-10-22 10:21:22'),
(10, 'https://via.placeholder.com/640x480.png/0011dd?text=products+ut', 1, 'image', 7, 2, '2024-10-22 10:21:22', '2024-10-22 10:21:22'),
(11, 'https://via.placeholder.com/640x480.png/0000bb?text=products+cumque', 1, 'image', 1, 4, '2024-10-22 10:21:22', '2024-10-22 10:21:22'),
(12, 'https://via.placeholder.com/640x480.png/001166?text=products+est', 1, 'image', 1, 2, '2024-10-22 10:21:22', '2024-10-22 10:21:22'),
(13, 'https://via.placeholder.com/640x480.png/00ff77?text=products+deserunt', 1, 'video', 5, 1, '2024-10-22 10:21:22', '2024-10-22 10:21:22'),
(14, 'https://via.placeholder.com/640x480.png/00aaff?text=products+consequatur', 1, 'video', 5, 5, '2024-10-22 10:21:39', '2024-10-22 10:21:39'),
(15, 'https://via.placeholder.com/640x480.png/007755?text=products+aut', 1, 'video', 4, 1, '2024-10-22 10:21:39', '2024-10-22 10:21:39'),
(16, 'https://via.placeholder.com/640x480.png/0099bb?text=products+harum', 1, 'image', 4, 2, '2024-10-22 10:21:39', '2024-10-22 10:21:39');
>>>>>>> a732303a31819f04be6bd3d74026a9e84e113f87

-- --------------------------------------------------------

--
-- Cấu trúc bảng cho bảng `posts`
--

CREATE TABLE `posts` (
  `id` bigint(20) UNSIGNED NOT NULL,
  `user_id` bigint(20) UNSIGNED NOT NULL,
<<<<<<< HEAD
  `title` varchar(255) NOT NULL,
  `image` longtext DEFAULT NULL,
  `content` longtext NOT NULL,
  `posting_date` timestamp NULL DEFAULT NULL,
=======
  `name` varchar(100) NOT NULL,
  `description` longtext NOT NULL,
>>>>>>> a732303a31819f04be6bd3d74026a9e84e113f87
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL,
  `deleted_at` timestamp NULL DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Đang đổ dữ liệu cho bảng `posts`
--

<<<<<<< HEAD
INSERT INTO `posts` (`id`, `user_id`, `title`, `image`, `content`, `posting_date`, `created_at`, `updated_at`, `deleted_at`) VALUES
(1, 2, 'abv', 'images/posts_title_image/abv.png', 'sjdnsncscn', '2024-10-31 00:06:26', '2024-10-27 02:12:46', '2024-10-31 00:06:26', NULL),
(2, 2, 'Laboriosam necessitatibus aperiam consequatur blanditiis qui officiis atque facilis.', '', 'Fuga minus dolor quae qui in alias. Maiores dolore iure occaecati totam qui nostrum. Necessitatibus ullam qui consequuntur facere et. At est dicta veniam qui qui ut et.\n\nSoluta rem voluptatem nam error odit nihil. Consequatur est suscipit maiores. Qui consequatur molestiae nihil qui corrupti.\n\nQuaerat eum ut tempore et. Officia cupiditate reprehenderit quibusdam est animi. Est qui similique unde consequatur voluptatem numquam. Omnis nam dolore ea fugit commodi blanditiis dolor.', '2012-10-03 08:52:02', '2024-10-27 02:12:46', '2024-10-27 02:12:46', NULL),
(3, 2, 'Omnis velit nemo eaque nemo reprehenderit ipsum.', '', 'Quis temporibus tempore consequatur qui sint. Non dolore earum quibusdam illo eum. Corporis occaecati expedita qui tempore error aperiam et. Vero et alias et tempora atque eaque placeat sit.\n\nEnim consectetur deserunt ex repellendus autem aspernatur. Consequatur voluptatem consequuntur et fugit. At beatae sint ex iure.\n\nIste eaque pariatur doloribus similique rerum quo autem. Officiis est non quas voluptas. Quia dolor est eaque quam. Ratione odit nesciunt laudantium dicta harum fugit quis.', '1973-07-27 07:31:38', '2024-10-27 02:13:59', '2024-10-27 02:13:59', NULL),
(4, 2, 'Voluptatem possimus velit magnam fuga nesciunt beatae.', '', 'Dolorum aut quia ullam sunt fugiat. Iusto sapiente laudantium dolore. Et a rerum debitis. Ut voluptas omnis deserunt nesciunt accusantium.\n\nNesciunt corporis in quae est. Assumenda et ab eos dolor quaerat quibusdam voluptatem. Iusto harum ipsam et dolores in quae ullam. Voluptatibus reprehenderit porro itaque sed labore.\n\nPraesentium aspernatur expedita nulla mollitia. Neque molestias voluptas qui laboriosam non. Quas laboriosam dolores debitis ducimus ut assumenda.', '2023-07-28 23:17:03', '2024-10-27 02:13:59', '2024-10-27 02:13:59', NULL),
(5, 2, 'aaaaaaaaaaaaa', 'iVBORw0KGgoAAAANSUhEUgAAAWgAAAFoCAYAAAB65WHVAAAABGdBTUEAALGPC/xhBQAAACBjSFJNAAB6JgAAgIQAAPoAAACA6AAAdTAAAOpgAAA6mAAAF3CculE8AAAABmJLR0QA/wD/AP+gvaeTAAAACXBIWXMAAC4jAAAuIwF4pT92AAAAB3RJTUUH6AMdBBwZVgWbnAAAfQVJREFUeNrtfQVYXNmy9Xv3Xb/P7//eu/fOJDMTd/cQAsTd3Q3iIe4h7u6eTGziPnEXIISEuBCXibsr9e9VfU7P4eQ00NA0NKn1ffWRoC17r127alXVP/2TQCAQCAQCgUAgEAgEAoFAIBAIBAKBQCAQCAQCgUAgEAgEAoFAIBAIBAKBQCAQCAQCgUAgEAgEAoFAIBAIBAKBQCAQCAQCgUAgEAgEAoFAIBAIBAKBQCAQCAQCgUAgEAgEAoFAIBAIBAKBQCAQCAQCgUAgEAgEAoFAIBAIBAKBQCAQCAQCgUAgEAgEAoFAIBAIBAKBQCAQCAQCgUAgEAgEAoFAIBAIBAKBQCAQCAQCgUAgEAgEAoFAIBAIBAKBQCAQCAQCgUAgEAgEAoFAIBAIBAKBQCAQCAQCgUAgEAgEAoFAIBAIBAKBQCAQCAQCgUAgEAgEAoFAIBAIBAKBQCAQCAQCgUAgEAgEAoFAIBAIBAKBQCAQCAQCgUAgEAgEAoFAIBAIBAKBQCAQCAQCgUAgEAgEAoFAIBAIBAKBQCAQCAQCgUAgEAgEAoFAIBAIBAKBQCAQCAQCgUAgEAgEAoFAIBAIBAKBIPFBRLB/VvZbZb9X9hdlf1T2G+1r8iIJBAKBGwn5X5R9q6yCsj7K5ipbp2yrsgPKdipbqmyksmbKCir7q07aAoFAIHC9l/wPZfWU/ajsorJ3FDuilD1TdlzZTGUtlOVW9u/iYQsEAkHCiBn2d2W9lJ1R9sGKhT9//kwfPnygN2/esH38+NERYX9W9kjZQWVDlHkr+zcha4FAIHCOnBGSKKMsRCNWO0DAV69epY0bN9Lo0aOpQ4cO1LRpU6pTpw7VqlWLWrRoQf3796fFixdTeHg4PXnyhKKioqwI+4Wyvco6K8ughU/kDRAIBIIYyBlEGaDsoZFNX716RTt37qROnTpRoUKF6IcffqBvvv2WvlX23Xep6fvvv1cfv6NUqVLRN998Q6lTp6asWbNS+fLlaciQIXTo0CF6/vy5I8/6hrJpyry0RKN41QKBQGAR1miixY7tIYzQ0FBq1qwZZciYkUk5ffp0VLhgAapYtgzVq1WDmjdqSK2aNuGPDevUpioVK1BxLy/Kni0bEzdIPFPmzFSjRg2aM2cOXbt2jX+vBZ4oW6msnKYKEaIWCARCzprlVXbdyJhr166lvHnz2khWEXTZUqWoTcvm1KdrZxrQszsFKRtgMP3//bp3pa4d2lGzhvWplJ8fZcuahb1reNZFixalgQMH0smTJx3FrF8p26ipRf4kRC0QCL52goaWeZGRJcPCwqhAgQJMrIWUx9ymRXPq36MbEzA+xmY6aePfndu1odrVq1GB/Pk4PALCz5MnD/Xu3ZuJ+tOnT1ZE/VLZamXFlf1OSFogEHytBF1Y2WOdGd++fUv+/v4c0siniBQEGxRHYo6JrHt17kRNG9SnYkWKUNo0aZio4aEjsXju3DlHoY/HmlQvmyb7kzdNIBB8VeGNQWbvOVu2bJQ2bVpq1rBBgsjZiqwRImneqAEVLVyY0mgedcGCBVkZcvPmTUdSPSQT+yv7RsIeAoHgayHoP2tVgHZMnjzZRpr581HvLoEuI2czUffu0pma1K9HhQoU4IQiYtQlSpSghQsXskTPgerjmLLGyv5ViFogEKR0goYO+bZR6xwQEMByuXKlS8U55pwQou7ZuRMrQnLnysUkjTh17dq1afv27fTunWXhIj65QZPmiYZaIBCk2PBGZWXvdeaDXrly5cqcHKxTvZpLwxuxETWUH1UqlqcsmTOzB59ZfUQxDIpeHCg+HigbofUIEW9aIBCkOIIONDLe/fv3ydfXlwtPGtev6zaCNipE2vu3opK+PpQuXTom6ty5c9OAAQPo4sWLVolElCoeVVZNU6PImysQCFIMQY82st3169ft1YItmzRO9BCHI6Lu260LtWzciIoWLqRJ81JR4cKFOZGIx2hRQo7y8enK0og3LRAIUgpBTzSy3JUrVyh//vysrkgqgo6eSAykhnXrUIF8ee3l5D4+PjRz5kz29i1wSuu+90chaYFA4OkEPSmalu3GDbsH3UJ5sHEhaGM1ofH/QabPJ4SoewR2pDo1qtsTid99/z1VqlSJVq9eTS9fvjST9Gtl87QEqHjTAoHAYwl6hJHZHj16RKVKlbLFoOvFHIPWNc2tmzejWtWqUoWyZaiUny+VLVWSKpUvR3Vr1iD/Zk04+Yfy74SStZ5IrFapImXLmpXDHohTN2nShPbv30/v3783E/V5Zf7K/lOIWuBg/f9Wa337v1qy+XutBzr+/x9auwEpkBIk2QLtH62+WnmjVapU4VBC7RhUHCDLTm0CyNvLi0kylfJqv1U/YzR8DsUuObJnJ7/i3tSgTi3q0q6tUyXjjrz1jq0D+CDImCEDJxJRWNO9e3c6c+aMOZH4XtN5l1f2B9loX+06/71GurmUVdFa3U7RpgIFKzuLCJ9WEHVJ+z+Sz7u16UHdlJVVlkpvPSBrSeCOhdvSyGZowI++ztBBwwu2ItIByrp36sBd7UDCmRVJVvcrTl3r1qT+TRpQv8b1qU21ylTVx5vyZc9mqxZUhI2wBLrccdOlFs2pr+ZVx5eo4ZUHNG/Kh0QarXQcFYljx46l27dvWyURFyrLI2O4Uvy6/mdtek9WZbWVDdcacJ3VBkd8oPjhrUbeK5Q1VZZavGtBYi/m8kYdNNCnT58oELSfT/EoR+RYt2Z1Jtw82bLSjz070/k5U+naj7Po+qLZbFcXzqRzc6bQgXHDaW63jtRaEXbBXDk5dAKyzqBIXf1+CmjW1B7+SEjpOCSB+bVEImLUpUuXpkWLFtHTp0/Nm+wXbapLavGCUpSj8RetX0tjrb84vGJkkT9S4gAdvi4oGyjKIUFiLu6cmldhx8yZMz8jxFEgX75PvbsEfkHSIFS/4sXpm29TUasqFZmMrym7amHXFWnfUIR9ZcEMOjR+BI1v608Vvb0oHTxeJur0HLeG9jmhoY8eyquvWbUKh1Tw+OFVoyJx27Zt3ADKpJ0+pd0e/kM2l0euW1SQ/k1ZKWWDle3RCPmTMywLuSaqVXGQ3717l5Pkly9fZinnnTt3uOUAbpWxzN8EUbeV9gOCxFjo/6dd/ezYsWPHZ8SOs2TJ/KlzuzafzKTZp1sXKlywIBNsn0b1lMc8y5KcHZH1qZkTaW7XjlTFx5u72qVKlRp/i6pWrEDdO7aPP0lrRB3Ytg0nLDNlymjrZZ0pE1cknjhxwio+vV1ZaXcVuRg8vt9oCarfarHxP2te4J8N9geNiH6jX6W/xs1veM3wemTSBkvM1+ZlvokrGYNoHzx4wC1uMbYNPWeQt2jYsCFP//H29mYFU758+ThUVqxYMSpXrhwPrBg6dCj/DAjcQXtcrKUF2qEhJC1w2cL/ndbXwo6LFy9GoQ2o8kCjWjVt8gVBo4ikiFrIIOieDeow8caFoHW7ZifqSTStU1sqWagghyZg+fLm4ZakCY1P42Pbls3Jt7g3JypB1NB3jxs3ju7du2feXJgiM0dZdmdiigbi+GftdQTB/lVTAmCKuZ+ympqSpLsWWoGscbayZcrWa0mqrcoOaEN1D2i2Xzs8Vilbrm3+CZrqBgmrdsrqahNoCmqSwv/THsO/eDpJmEIXebSk3iYtRBUnLxmeMSb4KIeDxo8fTy1btqSSJUtSjhw5+Halj2iDYX3oQyX0tYh/4/P61/EzXl5eXNVqkYzWvekNEj4TuHoTDDGuMmM/jlrVqn42E2W/7t1YlYEQB5KBzpCzmagRrw6bPIaTi4hng/ShCilTsgT3oU6oLA+HCQi/gPKK9I2H54ZNa9HfAxn8PtpEczMB/1EjwKwa8dZX1lWrxFygbUyQ6knt9zzRkkqfKPHwWfPcMPDxjrJzGsmv0sg8UFMs5NaeU7KWjBleb4QK8ivrqWyXFoKLivXFUIT58OFDOnjwIE2YMIEaN27M1aesMtLI2DZH8zu+uWVWN6vcuXJFFS1cOKpUCb+oyhXKs1wU8tD6tWuxiqly+XJ8yOfNk4fDcfg9+B0YZoHDHn/PAhs1qZ6QtMAlm6KGMZmCuFznzp15QZf09fmoyC7KTHxQeIBMq/v50Pm5U+NN0jpR4+PmoQOofplSrPqA94KilCYN6iUoiWiMT1evXIlDKdhgGGo7aNAg+uWXX6xI74iWpUd/jx6ax7tDI8AH2rX6M3kGPmqHxUVNMjZL80bLal73vyelqsVAygjp5FPWS4snP44LKeOQRdhhw4YN1LNnT04OI6TFhKx5xT98/z2PbMPwiRK+PpynQBEWZKIogMIhrq+TIJPp6w4dFzHuDSSeM0d2u6ddt25dioiIsHpouCH9lxC0wBUbJIuyu8bVNXv2bF7calF/7NW502cj4WHhQtOMBVo0T246ojzga06GOSxj1MqbPjN7Mo1r04oK5MzBB0B65f2UL1OauiUgNm3XT6uP7Vq1JG+vovb+0xUrVqQtW7ZYtTX9mIgKgOSAd1q4IESL53ZU5q3FUH+bmN6fSZuMG0knLZwTJ1JGQRISecuXL6f27dtz2EEPY+kecob06ZmQcRPDMOP2Aa2YZK0qX53V4ONmhxyHrsFHrHrPnj1WKo/hMq5N4IrN8m/a1dgOVOZlVF6H8jw+KU8jWhwa/27bsgVvgozK1gb14ZhyQgla96Zh24YPpLqlS7D3gw2HeYaoWBzgov4euMpmzZLF3ta0a9eudOHChQQxHm4eSES9efOGnj17xrHuW7duUWRkJP/u48ePR2FaDWzfvn1RO3fupF27dtHu3bvZoDZBImr9+vW0adMm7oeN9yE4OJinqx85coRjn+iXgskzuF5DZYC/B9JyMDLMGbzSqi9Xal52US2m7hIP26C++EG7oazRQjNRcYkno5vh4sWLeRwbknj6fEs4Ejhw0aYW49TgIUNnrxNykAvaDVjlOOCF586Zkx8DhiHjfTLhuZaDkFCHIMHezBc9ORC/Uws/qlnDBl/EoXE1zJs7NxeqDG3RxK59dpVBGQK1x+DmjSkH+kOrTYgNCGLt07WLS/p7tPNvST7K+9GLXOAJYZoLYvDm2CZkeiBDEOOpU6dAsLRu3TpasGABxzsxqTwwMJCaN29OtWrVioIqAE2diijCwIBctEzNmjVrFA4DWHp1sMHrS6tuCOk0w/9BOrrh/9CL80Gpru34uZyKEJDsxO9Fwgsqgzp16lCjRo1YqdK3b1+OjeJxgegPHDhAp0+f5oMCh0YskjGr4p4ILcTTQAuJ/MEZwjGsr/9RVklLxl6JS2wehw5I+ccff+TiKTxvELFOyniNsmfLyjFixIw7tWnN4YoBLibkmNYQ5KHw1PGY8F7g8DThqD6mTSBICEnXMV7pX79+zRsfC69qxQqfrRZ8GUUQIM5aJXwTHIeOKTa9vF8PKlOkMB8GINPSJUpQ944dXELSKHLBFTh3rpy86UGKILuVK1fSsmXLaNSoUUy89evXp7Jly/KhlT17diZYkIWeNNLVAEZFADx/fA8SUvi96dOn42sxSBcxUXjwiIln0Ug7M5NwJv4IQsb3gJz1nwGJIz7Ptwr1Wtj+NpJf1n8fBIafg2oBhF6hQgWWjIHEEcJCohTDetF/JQ7E/UkLiWxW1kVZXk1h8QVZG0j5T1qyD0no41rSNFYp3KVLl7jICKoLMynj/YfOvaSfL/eKQesAV/R5SdBB36qlekzZ+DHikMTeMSk7uosXLUgoQWdUdsu4suAVYsN7exX9rDbBF4nCpg3qMQnkzpqFdo8e4rTcLq6G8EnwxFHUvFJ5WwJRER902PBeXLEp8Tu6tG/LI74QtsFG02PURtLD//H38T0g11w5c7A6BMNv4cUh3onkaY0qlalezRpMIBi669+sKZekIyzUIcCf46EdW/tzLFO3wLatoxkSWPieDjD1/XiuuLbjWo3fCY+xbo3q3DiqUrmy/LfxGCB/hFQRiSyQPQ6FH7Skq/EgSaWpZeDZI7EGMhwxYgR3Bzx+/DiHZ2Ig7SgtXrxXWT9lhbQwma7vTq0VAW0yTot3yPyfPrEcbsWKFdS6dWsOX5hJOac6ZEqX8OM1h4ZZxphwUrXDNa4fVLLi9cTBvXbtWvNTjND10QJBfAka3s4246rCZsVGUZs9ypakM3WWa9+Oe2vAU5zUvrXL4tCOilzOzp5MI/2bU07ldaK4BZ5Us4b1XbbJ4Imh+x4khLkQSsibl4oX8+IkJeKajerWoVZNGyuybMmkCmUI4tm4VkN6aG61GmRqueoqs/zdBo16r86dOKkKoofyABPUIR2DAqGET3EqWCA/v2/6LeBbgwQN/0fjKUzVQbgG+mHEyhHasegWaNSR79cab03QFCOfYpPEoXIPsXYohhDDNcaUo5NyferWoX2yImWr6locknj81apVo8ePo51LH7SeIOJFCxIUhx4YrfP9qVN8PYZn0LpFM/pSD92VvTZs8GYVy9Gl+dMTjaCNIY+f+nan4vnzccgDV3h4rAhVuMqbRpEMyLeXIl/j9dlMtsmNJKI/j25fkLr+mHur1wpeKDx6ePlVFHEjFo+cAkIrIEqjbhhEDgJFHBihEVRkWvTgjhMQ30fiE8UemOCujzXTQzIIFaD0H9PekwMpD4jje46v4aaDcBXCWchPmDBbGisJEkrS5YxxQngBiLvyAFl1nTYvUPwf07jhQRfOnYtCJo5yidwuLgnEPaOHUq2SttmJ2NiYYQjSSe7EmXwIPDpx4yDqGdiJ27gihILQCW4PObUDWg/34CMO7Ro1avD4scOHD3Py1GIEWTRvGbK4GTNmUPXq1fkQYEmcpr5AuAgHPW4oCDUlBSmbDzHjTQSPCTcmfMShHVPPGHj8eJ0CAgLMIaLTEuYQJJSgU2vtFO0bq1OnTlrBiq/lokacFBsOiTB0tUvMMIdZMx06aTT5V63EjZcQly5UoACHH4SkXeMxgrTRGwUdB6urW4pXkcLsIerxYV2iCC35sGHDuIIPh7pO1iAoFHHAW0aSkjsZIpb/3XdRGTNm+Kx+3+e6NatHIRTj7kSf8TnitoREH+LIOJjgwSOvAHUGwmgYDoFDBB8R9kLICzkCK4cF4Ri8PoXV80XDJQNQ3FRGCFqQEIL+nVYmbAfkWvCa8qjrL6R15oWO0ILelyOwdnW3kLNuCKkcnDCSBjRtSNkzZ+KQhy0u3UDINhFCJWiS1VERU/1aNTlOjzi2HjfWyRpSs5EjR7JCpFu3bpyExA2MFTJp0kTlzZ37Q5UK5d8qQvyofl+U20kZVYHqpoCEKySbvt7FWMuMUJk9mYrwjj50IlVqPvxh+lCKVFzlmpPj++b6ABw2WTQZJbTtJgySOLQgoXHoQOOKCg8P56QR1ADmBakvSpRQY9Gi6VHE9AluCXPA0ML06NRxrPCY2qktVx9iQ0GeBpUDvCMh2cTzPHHlR6wYHicORnuST60FEFQqjczw72JFi1LThvWj1CGPoqcod5MyvGQoYOD9wjOGEkfvTQ4DAWdIl44HTJQuXIjqlylJHWpWoyB1+KOydWK7AE5Qd65Tw7bO1PNCstXstCAEAi8bz33OnDlmgt4sU30ECSXpglrvBnscGl6RPgLLiqCRQERJdiZIjAb2cVuYA3Zs2ng6rAg6ZNJoWtizM/lpU17weKC8EJJOfLLGvxH/B1ljDBm8S8StcVD6KA8V0+H7dOviPk/ZUDEKeSPKsvPkzsXJO91DBiFjEpBvwfzc03xM65a0akAvHjCBAqlIdTu7poXSbhgMaqKV/XuykggHEpKsxueF2DVCQQgLDh482EzQZ7SCHSEbQbwJ+j+1/gz28mVcVXnCSvHiloTXE1WFeWxVhYOaN45zf2hX2HHlsYOgdZJeE9SbBwJgA2JDIqaoN8MRcw9ZYxwaQgjQe/dNAmLG30cYBlp5eO+pU9s8ZXjMINYafj40pEVjWj+oLx1XBzxuYkYCju0GiNBag7Kl+HeiaMr8OJDwxH7BvjEB/W4yC0ELEhrmmBCtLdeyZby4UZjBFXwWmwOeExZszUSqKnRkEQaC1kl645D+VKOEj42k06ShapUriSftTrJOIhUGiLmOuuXBWWCpIKotlWXNlJGq+RbnEMWOkYPo/Jwp7ESAkOMTjgOJY/4m4tTIv5gdAHTMA0GjAtWkbnmq9bYWshEkiKRrGgdrQg+NHhDplEeKjL5VmAPX2+/VpkBP571jhiZaVaGjEIeZpH8eFsSHhe5J165eVcgzhXru0HU3rFubKyh1Ysa8zCKKqLvXq00bB/ejs7On2OZluqjrIvqXf8tj4fJyKMVYG4CwDgi6R48eZg/6qVYiL0QjSBBBp9WaztvKxJ49szfwR1GIFUFDJ5otaxbuEzEjsJ1b4tC4moZNGfsFQeskjf7SGKuFuCP6WSBJJBK8lEPM+Ij8h3fRorbRaRoxF8+fl4a1bEqHJozkODJ7yi5uPTCkRRNOSKORfy+ta54eg4ZEDwSNVgkmPNaGJwjRCBJE0H/QMs529O/fX+/LYRnTxefwNVz7MMEb5JnYBB05bxoTsRVB22PSA/vYqg7VZipWtIjEo1MIOaOABNNOMHcSBzDizAVz5qBBzRpxwRQ85cS6xeH3YhYnPOiCam317tL5VxWHImt48lCzYOahCXe0joBCNIIEx6F7G1cWJlagPwLE+lajqPB/qCawWXzUog2fOi7R5XZo7u+InO0kPdlWzILNhNik0dsR8zxiRggBOneQIHcTVOsN6qEA9R6jYde1RCRmo2HUG0a+eRUpEm0iC6SH2CPw5NER0YTzUk0ocBVJ+2oN3BlXr17licfYFBhDZUXQyNyn5yb+6ViylJhhDl0DHRM5h04eQ+sG9dU86FRcutxXkoUeS85wDNDiNr1Weo61WLpIIZoe2I7OaYk/d+Q9zs+ZyklHHPpokGSWnLLEMFMmLoM3YbfWlExIRpBggsZJf9bYPB29hBHmQFtOq00E0T70pvBqIPBPTA8ane2CYwhtIP44r3sglS1axD4CqXmjhhKD9kBihocKvTH01d9pFX05s2ShrvVq0ZbhA/km5S7VENY0QijoPYOwCqoR9TUVxL1patp60xQubC71BmZKJaHAVQT9L9rgSzumT5/OnigqpXo6CBWgaRE8izqlStDJmRMTZZNcnDeN5yAaSTlYkXKI+tz+ccNpYc8u1LJyBXv5N0Iz0EOL1M7zyBktbeGl6g2b0I+7qvJeF/TszO/7kSljuajEXQSNWyEGSGTQJuCg/azx0MdjxbDaWrVq0atXr8wE3UYIWuDKOHRn4+rCTLwsynOBN9q2VQvLMAeqDVNrw2S3jxzEZOrq/hvG0Aa85WBNsQGda40Svqx7TcWJo9Tc5EYfkyWk51nkjN7ciDXDI+V+MNmyUr/G9WnX6CGcW8D7j0Ild/Z/QXwbj0Hv+2LsoIj8BpwX3DKDgoKs5hMWEXIWJFocGkNKy5Qpw5vFUftRlNbC20EZLTxZJAtdRdLwlPD7dG9579hh/DfQM6GoVpygV4yBmFE8gx69QnieZbjpYAwZmg5hrf3AXrM3Le7dld/7YINy5+ycKe4Lbyg7PWsSVSzmxesMFYP6rUwffQU5J25sFv2gMVXl/wlBC1xJ0Gg/etnYfhTTL+AhYDJHP6srqfIo4FmAJIe2bMpEimvohQRWF16YO43Cp9nIGUUoowJacKIma8aM9ooxXDkx/RtabfQ1jqlvr1jyNdx49EQgDvoudWvSjlGDv5BUhiov2t3hjXUD+/BjQoKyQe1a9vVlvD0WKFCA5yqaMEMa9gtcTdB/VLbduMowYZmvm7lyWbYftTWLKcIeBuLAxlDEqZmT6LKT+mh8PxKC+PkV/XvyZi2WLy/HIo3eMvpVIwmIa6YnTDwRczyVJDN7zt9xSAOj1PQcgzkZjCKly27Q2xsN6w/OAFqtGuWmWPfQ2cN5adq0Kb179y7agHJlNST+LEiMOPR46/aj6XlkklWYAwUEKAwpW7Qw7R4z9ItNdXrW5Fg9H8jo0NPj6NSx9FPfHqxzxYbV+/LCW86viBraa2PDdyE6zyZoDhOoWxHeZ7zfA5s1op2IOVsQNMJdV9wYez48YSQVyWNTKZnldRhcgSG9cBgs2oxC//ytkLMgMUi6pXGlPXjwgEqWLMleNDqGBZlIMcjUlwOVfFbeDzTK6KMBrxoaVoRAEKtGKAOyKXwNGub2NatS7qxZtWqx1Lx5fb29eRBqT/GWU2T8GYqbDNyFzqbaQChrSZ9uX6wjJIuvuMmDBkEjCY3QBpwTf0NPGnxEWAbknCdPHjpz5oyZoKdJeEOQmInC1/pK+/jxI/n7+9v10FYeNK6pIFI0V0JfjlCTJM7KOPGnDN8Lrxu9DtDsJrWWwUdJL7wWDA3oK95yiidpKDjQYyON1mMjf44cNLF9QLQ1A6nlJTfEoKF9xk2uRKECHFZDKAOThPTHi2ZJhQsWUHviW56E/vbtWyM54z8VhZwFiUXQ6B3wi3HFjRo1irWeRQsXsuxtwQUruXIxsaLrV1wIWifpZX17UK2SfvbmN0gWQVuNcIqEMb6+LnUYSowcA9ZCtkyZ+OBGEVKwtl7c0doW3vPogBbsPSO0hlJzo/eMwwTrFGqTn376yew9h0uTfkFiEvR/axIhO1asWKH1h87JPXitPCCMONIThcFxIOb940bQCP9m9nFC2AwF8+fnxJ94zF83Ubdu3oxnYqbSVB2DmzemQ9raiZgxIdHJGesXHfKQV0ECvLfBe9aLU1DA5evrS7dv3zYT9GBJDgoSk6B/r2yLccVhejNCGJmVR+NounH50qWZoNHuE9V9MXWc2zI8iPyrVFReSFrehPjdVSpW4DlyQsxiHDZr7c8SSl16BwmnnsuIdHExlNlwC4RDgtizsWUtPmL9s4ev1vrQoUPN5PxQWX4hZ0FiKzlmGVfd2bNnKWcu24w3eDeOOtuBbH0L5GcNa7ADckbyp0KxorwBYBjoiRl2omEWM6+pTm1aU4F8NpJGtejYNq349oWpOomh5kDzpW0jBvIgWaxlTEoxhvTwmOBIsOxUrdsTJ06YCXqVDIkVuIOgR0QbrHb3LhUvXpy+V4QKxYaVkqNx/bocpsirFjdmv1kpOSZ3aMNNZ/R+GdAyo12jELOYI5KGnE2ffwmV0NxundiLhnTT1VWDUBa1qFSe/xaqGtv5t4zmPWOt5syRnXs/o4ALCXQD3mmTiSS8IUh0gm5jXHlPnjyhsmXL8rUOM+CCrCZ9N7e1XcySMQMt6t3VrmOFJ31wwkjWt+o9M1AeC48bmXEhZ7HYSLpty+ZcKIK1gynu6wf3Y5LGWCvXec+zFfl35KZI6O1cVXnK5sdRvXIlvvWhLsCitSgGL/9VyFngDpKug0pvfeW9fPmSqlatyp5DdQcjsHAdhXA/bZofaErHNryBmJzHj+SYXkZN55pDedhIBAr5iDlD0uhJnkGb2N24fFnuyxKiedJXXJAYDJk0imV1SAyiIKq7IR/yq/ecg/dA+/btuR2vCV3Eexa4i6ArGofIQudZt25dltpVrlDe0uvt0akjqzywgYKUtwyChufcr3ED9krweVxVoWsWr1ksPlZFrT2E0dKlTcNJQ26kpHW4i5w3PUEdE7vUqcka/PTcR7xBtDWKf6OYRveeDx06ZCZn9K9JJ+QscBdBo1jljb76Pnz4EK15vxXBIlxRuGBBVnJ0rFWdQxxDWzbh8UTwnOGVoKGRkLNYvLxoZagk9SpcmEMdkGcu79/THkqDQ3Bq1iSnC1kQ2ljcqyuH5kDAWN/GPuJYr2gtgBALvOfAwEAr73mUeM8CdxJ0QWUv9NX36dMnatOmDRM0Wno6Ilk/H9tYoIblStOkDq25gT6Tc14hZzFX9e5oQVmzZGaSblSuzBeSTnRSRDsBtBGIrSxc1zyXLFzQNrE7d27LpDVujVjHOdUNET3STUBRVy4hZ4E7CbqA1nDcXu7dqlUrJujyZUpbEq3eNIkJOUd2yqcMmwhhj/b+rVIkOcPTsjIh08Ql6dpVq9AP33/PobPx7fwtGyvhc+jdcXLGRO79AsK+PH9GNNJGVWKb6lXsoY2mDet/EdqAY4GhsPCeu3XrZlZu6G1F/0UIWuBOgi7kyIMuXaKEw42Dvsw2ffP3vOghVWrVtEmKIGcQLzSx+BjUqwcN7d+XRg8ZRBNGDqfJY0bRxFEjaPyIYTRq8EAa0q+PfbaeELbrDS1mixa0JfRKFipIW4cPtJR1mgkbvTxA2mjMhbj1uLatuGQbaxaOh9V7hZAHnI58+fJZ6Z4fKCss4Q2Buwk6n7KnxpXYtWtXJmi/4t6WmwbSu4Z163B/AsiUILlrUKe2x5MzSBbPAcQ7b9oU2rRqBR3evZNOhoXQxVMRdPXcabp2/qz6eIaunD1NF04cp4iQQ7R368+0ctFCmjJ2FA3u21u8a1ePx2rciFUdSBpCJRQSC0GbWw2gpW1Brc0AWgx079j+C+8ZCW007YK8dNCgQTzAwoT5yn4n5CxwN0EXNnrQQO/evW0E7VPc4aZBQ3PI6OCRVCpX1mMJSSdTeMnzZ0ylPVs20/mIcLp1+SLdvXaZ7l2/wh91u3P1Epvxc/gefO7a+TN09OA+Jmt43ELUrnuPSvv6MMF658vLMyqD40DS+J6do4ZQDT/bz6J9QYChlajxYPYrXpzJ2cvLiyIjI83k/EiZl3jPgqQgaAy7fGlcjd27d4+RoHVDRWGl8uVsvZs9dOMPD+pPyxfOp+PKE7516YKdkHUidtbuaT977ng4rV++jEYOChKSdkUBS4tmlCmjbRzV4BaN4+xFd69fm296MBRMWf1uSO0Q/sDvnjJlCllgoXjPgqQiaG9jT2igX79+TNDeXkVTJLngOSEUsWTebDpxJJh+uRKZIFK2Mv33nToaSovnzKKBvXsKUSfwPfPzLsbKoYreXrRnzNAYOymCwGd0bs9tTBFX9lE/i97OZjkfNP0IeyAxWLFiRW51YBF7londgiQj6JJa43E7Ro4cyQRdpFBB6mPRE9rTbepY5X3t2Um3tTCGK4nZiqjhmSN0ooc9hHDj50U3rleXPWHomDHx3ZEXjc9vGNyPm3nZ1EU5LDszwlDSDc8ZXRY3bNhg5T1jxtVvhaAFSUXQFbTBl3aMHz+ePQpMkuhj6o/r6V7z6iWL6NLpk4lOzFZEDW992vixQtLxJOiu7dtx3gMeMUIXVgQNrxql4U3Kl7VL6lA6btWyAIMioD5C7Lljx47maSncO0xvKSoELUgqgq4Odd0XU1U0D7pvCvCgQYjwXvdv30q3EyGc4QxJXzx5nBbOnC6kG98wh1YghTAHiNiKoAc0bchTe+AZO0pg9+oSyOOt9MTguXPnrLznKaJ7FiQ1QddXFmXlQRdUV0RP96CxOacrr/Wk8l6TipjNJA2ZHuLfQrrOe9H1atVkaWfOLJlphaH8Ww9tzOnaUX0tC3vZGNuGEW1W3jMGwSJcgr7nP/74oxU531CWQ8hZkJTk/Cdlk8wrE9Mj4EE7mkvoSTZ/xjT2WpMDORtJGpK8xXOFpJ2evhLQijJlzMjVhaMCWthnYoKc0ZoULUpTcSfF7NQ+oJV1aINLyLMoJyQVtW7dmjs4WmCohDYESUXM/6QNu5yuNR8nYyVh37592YP2dIKGegLFJcmJnI0kfeXsKZo3farEpJ2pLOwSyJNX9JmYut4Zqo4GZUtrced0nFC0SgoaQxtFixalM2fOWJEzhNDphZwFSUXO32sje6KVS717947mzp3LjWLghRTy4BDH0nlz2EtNjuRsJOkLJ45xBaKQdNytbKlSTNBofLRr9BAm6V4N61KaH36wxZ3Ll7N8Pbm3R/Vq9tDGwoULrcgZ4b5e4j0Lkoqcsyrbb16VL168oCFDhlCGDBlswzszZaJGygvxvJhzN1o0ZyZdTebkbCTp8MMHaOTAAULScTBbm4HaTMTooIg49LRObXmCD9att/KKrQqn9PCI3gwJDcEchDZOKUst5CxICnLOrCzYvCIx5qpXr17sWWCRox8uJhx7YkJw7tTJdPnMSY8gZyNJ79i4nhszCQnHJQ7tz30z4DGjQ51X3jx848udK6dDvTP0/FCAILRRoEABioiIsCJnqJnaifcsSApyzqTsoHlFPnv2jJsjwSNJrU3ehj7U0xofgZynjBnFfTQ8iZx1uxl5nhbNniledBysNw+MKMB9YNKlScMfkTiEU+GoPS7aEiCsEUM5N2nOy/8IOQuSIua82yqsYfSc8ylPBJOVPZGc0YHuWPBBjyRn3Ys+E36ExgyVasO4eNGQyYFsQc4gXsSWHX1vt47t2fHgOZvVq9PDhw+tyBnJ8kbiPQvcTc7/q2ydeTWiagoxZ52cMaaqgweSM2xQn17c8tNTydlI0ts3rJNpNHGpKuzQjnX6aEOKqdwxqY3wdRB5lixZaOvWrY6855+V/buQs8CdBP0XZbPMhSiQ0k2fPp3LYEHOeXLn4riepxLD6qWLuK+GJ5OzUR89c9IE8aLjMLcQI6ugaXZEzjw2y7+lIubMrPro0qWL1YxBjvQpKyves8Cd5IwS1T7Gid061q1bxxOL9YRgmxaeOX0bJDZz4njWE3u692wk6ZC9u7hviBBx7J50TOsWxF0CfaQVORcsWJBOnTrlyHterOwPQs4Cd4Y2aponpQBhYWFUGNOS1aJFB69mDRvEm5z1DRKzJR45jxg4wKPjzo4M3e8WzpohXnQCybtVk8b2W+LYsWMpKirKipzvySgrgbvJGT0ELnwxkviXXzhJAnKOKbESF48FvXWRfMFkFQzb7NgmgHWmUIC0a9WS/40rKL4HulQUvIBw8PNBBgJPyAb8ee2qFEXMRi/66KH9PO9QyDaeSg+1Pr2KFOHEYKlSpejWrVuOvOeJyn4j5CxwF0H/l7L1X6So373jUVbwJpD9LluqZJzKuHUiRYks4n0g9VJ+vlxui34H6GkATSosY4YM7LGg2AXeOYoC8D0YcV+oYAHy9famCmXLUB31O5o3asiKkZ6BneJ0XTV7z7MnT0z2lYIJMcTUf5wtXnR8D+9GdetQmjRp2BYvXuyInK8ryy7kLHAXOf8zRgqa24cCK1asYNJMzSXcBah7xw5xIkSQaLVKFalA/nxMvCB3eODwTPC70FlML53F8Nh02uggXQJltNTaR3wNGwfVinnz5KYSPj5M/BjcyVVgMZA1CGvYgH4UrjzMlErOuhd9ZP9eiUXHw3oEdvysHIgorNGaNWtyIZYDBEloQ+DO0EYxrcl4NJw9ezbKW3mvIFY0KG/dolms5Ixx9xXLleUMeDqNfLmYBZORCxZk/TTiejNnzqT58+fT8uXLadGiRVSnjm3at07SMdl3331vJ278H5Kp/HnzUuXy5Zis+3Tt8sXjBEGvWbY4xRKzuXhl9pRJ4kU75z1/Uje0F2o9ReE2t379ekfkfFLZd0LOAneGNraZV+HLly+j/P39P4Oc4bVC4B+XAa8g6Do1qnH/Xf9mTXimG8gZ6g9cGRHP1g1z3E6ePEnt27dnLz0u5OyYtG1eNrz1YkWL8kBPlOmCqEFUY4YOpvMRx1K092wfQHv9Cuu7RRcdd+mduhm+zZUz52t4z40aNeJiLAt8VNZWvGeBO73nQG3hRevMNW/evHeKmKNAej7FMDizs1OxvIG9enABCzxvEDTi2Ddu3KCbN2+y3b59m44ePcqeM4c8NG/YFcalvMpz9ytenBOReDybVq34KrxnPcyBviITRg4XLzruDf0/w3uGoxBDUcoBZf9PyFngLnLOouyyRWjjVcGCBd/Be4beOT6Vgvj+KhUrMPkWKVyYgoODmZRBzsiMq79BTZo0sScfE8NA1Dlz5KCuHdvTxZMRX4X3bCTptT8tEYKOY4+OIoUKcX6kXr16jrxnDB6sJ96zwF0EjYnD08yr8P37968DAgLu66GNujWrx+uqDLmSPpYegzV1zxkGT3rQoEGJQsh6IhIfOU6d+jvKkzs3LV04/6sj6OPBB0VyFwdHAlWDGTPaEtkOxlgBGN39r0LOAnd5z97KHpkW4ecNGzZcSZs27RsQm1eRwiyTi8+i79SmNWXOnIkTf/PmzeOYsx7a2LJlC+XKlculYQ144lmzZqVKlSpxDLFixYrcQwGf13uGbFi1guOzXwtJ37h4jmZOGi9edBz7ROdWBzludhbAPvER71ngLoL+o7Ll5lX4+PHjX3x9fa+jRy48ioBmTePlPeNnkCCEhA7JwZ07d9rDG9euXaM2bdqwh+tKz7lWrVq0f/9+boMK7fbTp09p7969/Hndsy5Zwo+OHjrw1ZA0vGgU5QhBx7xWa1SpzOtDrX26f/++FUFPkindAnd6z2WUPTfH2MaMGROhFup7EFq50qXivbHhlTRtUJ/JE03OQ0NDmaBhBw4coHz58rnMe4Z3DM0qwib2DKehNBeHQu3ate2edMd2bVmG9rUQ9IkjwTS0f984ldsHmczqe1IiQdesWoUJ2sfHx4qgL2k90YVABG4haDR3WWlehVeuXLmQI0eOW6l5snE2CmzbOt4bEpu7Ub06TMLo3xEeHs6JQYQ50A0vvl6yTrJGcs+UKRN76Doxm41T7+pQ0Js8IeyxbsVPdP8r8aIR5pg+YZydjHDoImyFtpsoJoJuvFXTxixLxKHapH5dblKPf6NqEzehgOZNqb1/Sy7P79Gpo72S1FXl90kd4sBa/V6tqfz589Ply1/kzMdKaEPgTu+5uEUzpOddunQ5oryITyA95VFEJWTDYdGjmRJ+V968eaMpOJAwdCa8AVJF0u+bb76xm54EhBUrVox/d0wEjay83ksE1qxxIyaulK6FhmE6+fSJ46lhndpcQFS8mBcX9UCdg8MNRRkIRXF58w8/cM4AlibND/w5vdgI5fgoPsJ4qKLq0MUYqMoVylODOrWodfNm3D+lr6Y79ySyxmNFARY/x4wZ+TA3YaskBwXuImjE0eaaV+C5c+ci1OK8DTLMmyf35+6dOkQltCERPLP0atEjcbdjxw72nuGdICYcV4LG4zESs9n+8Y9/UKFChZj4HRE0DDFpJA51ZQekd3u2/pwiY9G6UiV0/14aO3I41apRnXIpUgXpGsvmbeb8TQb5iW9wYBqUMiA39E/B4NX6tWoyWQ/Q1oGnNPHPrt2wMJ3ehFfKyokXLXAHQedUdsfsPbdv3z4E3rPaxFH1atb4lNCNhZ/HJsWm1VUcd+7cofPnz1O5cuXiRNDY+GbP2crw+9GnOiYPGoeDn5+fXXONjyOHDE5xBI3nczo8jAYP6EeFCxW0J0ddEe/H7yiKydc9e1K3bt1YL1y6dGnOJ9h6tdhCUHg/0OiqUvlyPMyhvwcQNTz/YkWL8HpCVSsGU5iwRNnvhKAFiR3eCDKvPEWaJ9VV9xfbbMG8H9EwxhWLvo82oBMki+GyiEErT53KlCkTp+KU2Lxn3f7+979TyZIluWTccmCc8p5Hjx4drc8HSAueJbrapSTPedeWTVS9alV7vN7VOnN4yi1btuQKUKhxIEk7fPgwH5BBQUF8W/rO0NgKnQrLlylNXdu384hEIV6z4sWL20NmBjxQll8IWgj0N1oS709aIYlLrlXa7/k/ZcfN17cePXoc0bznz8p7fusqbwe/B14UyLBEiRI8leLChQvsQceFPPBzcSFoPdSBjTVjxgw6duwYKzquXLnCoRXEvOHhGb1I/FsdRhSyf0+K8KLxHKDxRh9j/XaC11iPubtab16lShU6dOgQ30xAZvioFx8hbo3vQ4tYKIEQ70Y/Fu6CmIwJun1AK14niMdv3LjRqkP/aAlzfJ2k/G/KSisbrGypsu3Kdilbq2y4svJaQ6N4LQ7D36mBQkHjilNe7aWcOXPexKbLlTPHsx6dOrxx5aKHAkBvJbpw4UKOFaO8Oy4hDmcIGqYTEdQaUI5A3ocEmCOCQvLrp0UL6f6Nqx5Pzru3buYGUbrCBSSDLoSI91euXJkLMFzZ7wS/C0lXqHOM5fu4IUHSiNe8UIH81DOwI/XqHMjqj7j0EE/qMAeSn7jx+fv7P/n06dM7cwcEZd8KQX895Pw7LfmATnKvyTHQA+Cg1gfgT84uEENy0FzD+nHq1KnHNd3zp2qVKz1UpPrZpT0OugRS4YIFedGjKdKlS5eob9++cSZoeMYwhDFiI2idfPTrfWxkhO8ZNijIoz1ohDXOHQ+nmtWr8evFFZP583PMH8T5+vVrLtw5ceIEv+6ZM2d2KUkHBARQZGQkkzNIGp70ypUr+e8gpITm90G9PEPVAeVR7RrV9EP+qXpedyw62TUUL/rr8Jr/R9kYbSpwXPFG2Xy9F21cF4n2vWmVXYsW23j16kHJkiWvIiufOVOmp8rLeeLqjTRAK6OFfAveLLxo9DrQr8ExJaS8vLy4ZzR005DSxUTSOACcViMoQgto2YJ+uRLp0QQ9athQ+2uGGLCeMLXosUJz5sxxGUnr6o0pU6bYCRofL168yN413hOENvp6SBUj1ip04WhPoNbGx2nTpkVaDLBYLsnClE/OuCatgejALqN4/pyviz/99BNNmDCBxo0bx14QSpcfPnxoHlq5X69sim2hGP5mE/Ni27Nnz2VFlC9Tf/ddVCk/35tqkb5PjIWP/tDcKUwRIrL+a9as4cb97OVq9v33332RjIInpgM6avTugDdtRc7OEo6ubqhSqaLHTvaG5x9++CAVUweZHm9u1aoVvX371lLRopN0//79XepFI5QSEhJiD3Xg47Bhw+yT31ly5yG6aIQ5iqvXE2uqYsWKN9Rraa4XuCVVhSmboL9R9rOh9wUtWLCAqlWrZq9006/1WCRoPo+kGsgaV1UDEKf+exwJ+l+08fDRxA2BgYFX8TdA0gHNmt5OrE3EU5KbNuZCB2hw27Zty5rkH5QXnc/bl/IrS58xE6XWYsUweHlQB9jvlh8/snrgb3/7m2Xc2RlSgfeeJ08efq1L+PnR+ROe2cQflZBTxo+zq1PwWmBSTUx6cCAiIiJaoyrzeLH4eNJDhw6NFuZYtWoVr13E+ZGH8BSCxuOsX7uWbUpPhgzP1Gt1w9wnXZm/hDlSJjkjGbhAf6ehaGjYsCEvBhAyEjvQmSJDDsKGt5k9e3b79b1FixYsbTJgirLfx7RQtL+bSllktHnx9+49KlSo0EOW1uXJc7tP184vEnvxo+oMzwOZcjy/pn2G0LQjkTQ19CL1W7qJqrZqT1lz5WaPOnXqVEjU0NWrVzHZhQ4ePMiNbFIZSDw+ZILni9e4c+fOtjCK+vepo6FOE3RyCItcv3CW6tWpbY/n4yOkbrERNAgUXi/WlaMKTWdeW7ymWKtQ6YCk4UHj5odDAF/nOLQHETQSmtDvq9fi0+jRoy9ZDLNYE9u+E3geOWMoay/9zUZFXdWqVXlT4DrfuHFj2rBhA3sgKEsGKT169IiOHz9Oo0aN4nJpfC+y8iAtDegqXj2m01z7WiV4zMYVtnnz5jtq87xTG/Fj9cqVrrk6OWg1UggZfRQDYENnzJSZ+i1eT4uvPKcfIx/TostPaf65+zTi50PUoEcQ5chfkD1q72LF+MDKmTOnS67l+NsgsVmzZvHvy58/n0d2t8PjDdm3h/Lly2t/XfDcoDGPrewdSguoOqzCRfEJG+H7cOiuXbvWLrs7cuSIPYyFSeyeVPqNXiWYxIPXQN1eb79+/fqZRZgjoxB0yiLoPMpu6/FmXNexAJDUAVmAkB0BGwsxWHgp2DzInON3aDjkaASPIf48wpyN7tKly0P8/fTp0z3rEOB/1x0bCH8DDZigi4WXVrxiNZp44DQtuvSUFl58xLbo0hNaqAh71LZQathzIOUu7GVTJ7igNSmHNEqU4EMPYSVMFYcW+siBfR5H0JAGLlkwj29d5ufZo0cPzls4KtrBARUX2aIzJI3XdsSIEXaCxnpFhSE+j6nrQR7WmwNeP0JHGTJkeBkeHm5Wc3xW1kzCHCnLe56ov7tIBCIOCq8DsWWLslJLoHoL13NsCPychg+OpD/a5/6saap/LYl68OC9j4/PWxBfwfz5b/ft1uWVWwsC/Fuh3wdvXr/qdWjszqPRSBr2oyJqeNYgcP9hE6iAT0lbL4l4VseBaBAuwmuPisOmTZsy8Xt7edHpo0c8LgaNA2Vgvz6WBT94ndB+ddmyZSyBU+83D+dFEhpzIUHqMXnP5hh/XBUx7dq1sycJd+/eTTly5OCvQcXjaQSNxCYSnOqQ+jxmzJi7GikbsVj6Q6ccgv5OjwEjfAEhPxY/dKnIqjsDndzRV0JvEKSN4vmjA4JOh5bIxt+xd+/eD8oz+IzwRo0qla8ndnjDagN0CGhFBeBhqY1dwKcE9Vm0nhZceKhI+cmXRK1sSvB5ajtmOhX0LWVTfDgR7tCv4JMnT2ZybtasGRMbZH+jhg2h2x4os7t16QJ35HNEoPq4MmiicWtAlSUOqLiWzzsrX8Tfa9CgAYff4EVjentarQtefIc+JHWYo6SvDz//KlWqPH/16pW5aOWCFK2kHIKurnm6XIaMsAbic9CLOguENurXr88LB2XNes5PWQ4HBF3eHH8ePXr0J2wotXmetQ9odScpNo/upfgV92ayzZQtOzXqNYgmHz7H3jS852hEjTi1IupJh85S7U49Ka0i17hevdH/efz48ZAVMonolXbwQG9cPO9x3jMe76XTJ6hCubLcWc6ZHtowZwjaWAAUG0HD8UBuBR60XoyUVb32gW3beBxB4/GiJzZuI2q/flD79p1F8VgFIeiUoXu2x4Bx7QS5Qq/64cMHig+gI8bCqVChAicSNbQxhjkMf7tntFX19i1I6jMeQ97cue+4Q70R0yZApSHGDWXOlJFJpFCJMtRh4hxWd8BzRvLQSNb43NzTd6hcw+axxqX1YQEgZxRT6MoFyP2GBA1gFYQnyuvwmCNCg6lokcLxKt+OS4dAY/VmXAkajgM8aDRQKl++PP8d6N/RNMsTp6ygBSm68qnnFjVx4sSPFltxhMShPZ+gUXW0Xn9HQRZY/NCNxheIKSJhiOvjrl328PIyY0zMEPuOVt4NmV6hQoWisOjKlSp1Sy3Ej8lhQ7Rt2ZwLBFBx+L2ywiXLULP+I2jw2l0swwMpL7z4mMl69ombVLGJf4wEjes9xhehdSQkffCYQTZ58+ShaRPHc4jAUyd8I/4cdnA/5eexYd/zDcHZZGls5AyVB2SNCAPFlaADAwM5vLFkyRLWQOPncPh68pisUiX8+KCpWbNmFMKTJuyVRv6eT9D/rixUf0dBzNgA8OgSAlSD4fegYkvvuW8sXDHorg8bfw6jodLbwgPvm9Svdze5bB48Dnha6jEpr6sgEzU2fYbMWShfMV8qUaMu1WzXlWp37EG+VWrGGuLA4QVpnk7MaRVh165Zg7ZuWMvE7Knk/KvEbjflUSSKmxT04kjIOatddtS6FT1TTp8+zbcz5Dzi8rvxdVS/otdK3bp17eGNjq0DPJagB2hzNbEWUUQWFhZm3oYILWYTgvZsgoYE7rT+jg4YMICJFT0mEgKEObDJEFPVSntxvBc1EfR35v4bKCPH5lHX/BeBbVs/Tm6bRw97YBZeCZ/iapOjb0RqSoUCCs3iEtrAc9TDGSjnnjN9KkWePpFiWose3LVDHUA5mKDRqwSyTWenpJtHiWFd4vA2jnxCGC62EWV4vTE6a+PGjZwXweGIz6EPtKcPk+3WsT26PPLzxwFkwidpnuT5BA2v1p4NhMeLjQDtc0IALS+SjcjOQ0KloZWJoAsYmzFBzte6dWvtqp/7gfJYXyfnzYFMOnTTKL0t6eeLmLk2Qy+dod9xansXN715D8Y7lS9bhrp3DqQ1y5dR5KkILov2ZK/ZTNCH9+yi3FqlHppPbd++ncMS8S3V1pOJULusX7/eXtSCw79NmzZ2gsZhqR+QadPZ3gccmmXLlqXVq1ezDBTfmzNH9gQNHU5OVqZkCT7IatSoQRZhjqlC0J5N0P+rhR/sHiwIeuLEiQkiaMT60O0NVy+U2OohbkNyEFZFV48A6OVRsWJFXmylS/g9Ti7x59iIWt/kPTp1oEljRtGan5bSjCmTaNzIETSofz8aOnAAjRgyiKZNmkArly6mg7t3MCnrBR0phZiNScLT4UfIB0lPRYYoW4ciCIe/cWpMfPXiKDBB0QmIulevXrZxVurvoHdKzgKFOP7fbtxMlka2GTWV8hb1praKxNHBDiSPsFIDdaimBHLWwxx4XSFThArLhGBl/yEE7bkE/d/oT6O/m7gmIc6HDZAQvHr1ijcEkmEoCtCwUW+FqFmA8WeuX7/OA1axierWqB4V5GHlt6MGB3FRyYOb15h4YfAm9X8bP5fSSPmLXiDKJo4Zzck4rIF+/frxQY1QR0JHXdnnGGryvCw5c1OFxi2p8/RFNH5vBJfkQ10DQ6l+z9lLycfX1/7zmKKS3JvzOycH/XWgrMXN94GVxFWQ/KV1f9aaFHkpO2PQILMHDTVHQoDYoF5wgR4eerGhfppr1t/4M6gkQ1gEG7pF40Ye5+FsXLk8RZOus170zcjzfIPA+4nY8ZAhQ7gDIPTI8SVpNKkCQWfJkYtK12nExUGjtobQvDN3bZLHS0+iadPnn7/P+nWd2IsX86IegR1ThPdsdA7Q1xqhQRyApuKyzxKH9gxShsTte2W1tbLuPcquKHtq7MOsJwmnTp2aIIL+/PkzS8iwaJYuXWpX0WmPQX9M0eIoW7ZssZWYK68L89c8ZRNhg0weM5KLM1K6Z+wsSWPobd+ePTiskCZNWurUqRNt2rSJlRjOxKPhLUMZU6xcZWoxaAwN33yQ5p7+5QtS/rVnylOaFXGDpZBoFauTM5JqKYmcdS8a/URw6CGsaKjgtUcuhaCTt6fso2yGRsgfHZGqnqRDDBgFKwkl6A4dOjDZz507195eWlkuw2NbYPwZTDPRm6hDhO8pG2lg7560f/tWIWeHJH2WPWkcvEiaooAJuQ7MftQVFbGFNFBu32XGYpoRftVWIGRBynqhED4O3bCPytZrwnFpxGfLlCxJPTp1THHkrBN025YtKIM6wHBTwSBiE/ZoPCDEmIyIGRrjalrc93lcSBUZYLTOhLezd+/eBBE0GthD/woPetGiRfqnX+pSO82jX2mW2OFwyJc3D0858RTv+cfZM/k6L4Qcc7hjxuSJlD+frS0tilegR0ZLWyhfHBK0Imdozfv/9LO99esXpKy1g1144SE3tmrYI4iy5cmnDoNvKVvWLNxOFBr2lEjOuqFVLlRE2D8IU5pwUxspJwSZDMgZTYkqKtuqzQiMBgzpRLkrYoG4aq5YsYJbWyJOjP+jBwcKKM6fP58ggob8qV69epzMgbxJ7yaprIyhgnGj8WcGDx7Mmxflt56QxLElBgfGq6H+10jSsB2bN1C92rU4lAUyyZQpc6wEnV59vdvsZbbQhZb8434oyltGQlAfqFCrQ3dWcUDRgUkpvsW9qb1/yxRNzNGqCv18ef9gGpA+VszQl6OMEHTSEvM/a+GDRZqnSkb5GsT9I0eO5NgflBLYFLj66bPi9Eki+vQJQw+NeOHJkyesPTWpOBBeqao93t9rh4gdkExhgSFW2M8DBnli429dt0bI2UmNNGL1s6ZOZi04bmuxTUjhYbO58lCVlu3If9hEaj1qCjULGkn1u/Wj8o1aUP7ifpQuQ0b2mNOnS0feXkWpReOG1Ecd8l8LOUPxVLdmDd6/RYoUoRs3zJOwqLMQdNKFM/5TewOivSvo2oW+zJC7gZD1Ulm8ifg/5t5hGjWKSQoUKMAEDS3l7NmzKaFATw38Tuig0UJTH9ysda/TPejNxqb/0MviMZbw9fEI73mWurIjCSYE7bw3DaI+e/wozZ81gxo3qM89SH7QyueNhT3GuYSpU9mqNFNzFeY3bChCSZvmB8qTKxdVUIQf0Lxpig9nOHIW2rRszjFoSBstQpTzJFGYNOScQ+u3bC/4wLQKkCz67GJhI1GnN+dBwxhUdiHEgeKBO3fuYP4fXblyhb1sCN0x1SKhwMQKED4OABStaEDIxVd73H8wetB6UhEEjcqo5E7Owwf0o/BD+5MtOd++HEk3Lp6jq+oAuXLuNH+8EXmeP5+ciBq68OvqcR7es5NmT5tCge3bcem7V9EiXImYJUtmXkcgHTgVcCAKFSxIJUv4kZ9PcaqmvhcDf1EkpBPV10TMRuuuXoNcOXPyAWdo9avjgDROci85/0YLF1w0ao9RUovuaPA69GQMpnMgDgyijOt0lIQCKhAsFIRUEPfWoy1aeTce/2+VrTV60F27dvUIgmbN86rkqXlGMu7CqQg6fiSEwg4fpNBDB+yG/+Pz504cZ1JMbqEPkDX+ffnsKToZFsoVl9s3baBNa1bR+pXLacv6NbR3+1Y6FnyQKxWnjhvz1ZOy2XFAeAd7CHJGOD3GOjBd4ipIfHJG/LatMnug+P79+5xkQ6EH3iBcddDTGVedN2/ekLuBeDfCKd27dzd++r6yzAbvf6GRoOHd47GXLVUy2W46Dm1MmkBXlVeanLxnTPG+ePoEHQ05TCEH98dqYYrkzkYco5uXLiTbhKKjKkzd9m3bQkG9egg5G8IcmEyvTVkxzgXVFVTFhKDdo9Log2pq/ZVHjBeeqp7wQ5IP3eQMnqvb0a1bNyZoU0XiRb3lqGaTjV/ElAsQNBoPJVdyHjkoiI6HHEpW5IyRWGcjwtlLjgs5G+1YaDCHPzwxlo0QzuwpkzwioeyuRCGGySKsCTUW8kDG2c76IFlB4pEz4raDNNmMbWT2oUPcuBzEhjgdPFb0tEhKwBvWi1QMw2OB3bpgXrMhZq87Oas4UJCya/PGZOc5wxN2lpije9OHOKzgicnGkL27aXDf3kLQeqKwRXMu/smcOTOFhISYt+ZwSRQmbql2N6O2GUk9lHZye868eXkQpkn/mGTAdGaLrnjzTN3sOhi/iIIWHitVID/1ToZjiFYvWUS3L19MViQVeeZkvDznL0j68EFOJnoaSeP9WDp/jnjReuOkdm15EAFyULhFm7BCJn0nnlqjptY3g/ThrlBlcGFHkSI8iUTvkZscABUJHht69aKqUAMmt/zN8JwqG9UnKFGFLhZz1pJTzwRs/nnTpiS7uDPix+Ghwdakq5F26P69dGTfbgrbu4uOKG/zyP49FHpgX7Tv0S085DCHDTzNiz57LIzGDB0sJK0MFbh589gqCi2mIgVrFcZCrIkgpbugv8oY24N+Bjo579+/3y2kGxkZycSLq1NsA2XxPZBFQWZnaN6CE6Sr4XlFa9iPMUYYX4RQTXv/5NEsCZt+0uiRdO740WQnqYNaw9Ib3rOTTmzZQGfXLqcLyxdR5LIFdGnpfLbInxbS+ZVL6PSG1XR8+xYmbOPPngwP47CJp5H0jo3rKKiXqDlQgetVpDBzQ58+fczb8rKyb4WgXUvQmBlov6s8ffqUWwriDUChybZt29zmFeNERtgCJNqzZ08uGXcEVC9C7oeEBebGGXBaa3P6T9rHy/oXMHkFtwJcz5o1bJDkBK0nBZOj3hkkGhEWGo1cj+7eQWfWraRLS+bR1YUz6eqCGerjDNu/jaZ9/sqPs+ji8h/p5M/r7USNcMmVc56XNIRsELcc8aJ/LfkGTxhur9GalQlc5z130jvQQdcIVQRID0kA9NFwZ1gDhNywYUOu+MICKFeuHI+2cgSI5XHVQlMcg+QHDzjQ0Glvj7F/B2YY4meqV66UpASNjT6kX2+WcrmcnOGhmu1qpNOx12NaeAMhixOKZO3E7JTZCPzCisUUvmsbBavfd+7kcY9MGJ4IPcwH6tdM0kapHSqIX76M1vXhnfTkcC05Z9NahDIQykAjIxA0FA+m09EtQI8NJCP1+De6kaEa0RGhI8SBrDIaMRmAxv3/oz3HaI2n0dQdv9dH/VxSbjToa7esW+2y676tau4aPbx9kx7fvU1P7t+lpw/u0bOH9/nfj+7cpge3bvw6NDaWv3vr0gWb5vnAXg5XwBt2npyje9UIgRzb/jOdOR7usSXk2zes+6q10ZDa1alRneW2qCR+8OCBWWrXVAjaNQT9W62Hs50Y4YkixNC4cWP+f1IC8WLorbEQJk2a5PD7xo4dy4Rbv359oxeNAHZ97Xk21xaObSbWxo1cls6Jwg5JkyjEBl+/YhmTYPwJI5IJ49GdW/TiyWN69+Y1ffzwQd2CPlnceqL4c58/faIP79/Rm5cvmLhB2DbvPdIyQXg0+BCd3LSWriaUnA3edKQi6Yuhh9Tf8Mz+IqikXDR75lfrRYOgG9evy2FCCy00aTUUIrVzAUEXM1YKon8GQgsYmInRUMkBa9euZTJF1zr0/7ACenw48KLXaodQbrQPMXrd6LaH54qOZO4maJDzup+WMjnHN7Rx99oVenLvDr19/cpcbuvc0INPH+ntq5f0VHnYds9aj7kqIorYvYMuL57jInL+1ZO+vmV9rB58cvaikdCdMGLYV0nS2C/oTcJOTo4cxoHNOiYJQbumlNve5f7WrVtUqlQp9lYx1DW5yOnQZMnPz4+b2aA5kiOggTi8aEzQMFQ33tPUKX9BvY293d3799SiRQv+/vJlStMAN8acUYiyfvmyBJHzo19uMTG78j3C73r/9g0Ttf64rl84S+fXrdASfi4m6DXL6M6l887F1K86H0dPTJI+rA6vIf36fHUkDYJu16oFt3rImCmT1b5covXxEbJNAEEX1TKuDBR7gJzhqRo6wyU5ILVDvw8kJBCXdgQ0/0frUcjuTJLALtrzHWb8JG4LiLOjhSQ6dA1wS0KwD/d2vnX5YrzIGT/z/NEDDlMkZoUmPGrEscP37abT82fQNVeSs2anf5xNV63mK2pe9V30yLh5jR7cvsEH0uO7v3AMHYbHhq/dtXv8SUPcyB1sWPHTV9l2tFObAMqs9hpqCrZu3WpeRj9rDqCQbTzJGafbdOOV39vbm6/8S5YsoeSGoKAg7rkRUxwa13w040f8HKXoho5627TFgpmJL+xizcuX7WGOpg3qJ+om06eiYKZgfBOCILKXTx+77WbzQd0yBvbtTYu6d6JL86e5lJwvzZtG4zu2oQO7tmthFfWaqOeHePjTB/fp9Ytn7M1/QjxdvY9R6r3F87bZZ/7cp48f6MO7txxLf/HkERP4vRvXDITtHi8at4wFM6d9VV40VxO2b0vZsmbl/bN+/Xrz8tmv3VqFcONJ0OnBy0bvGR5qjRo1kjwxaAV00ANBDxs2LMbvQ88QSANBvCi0MXS3y65VNx0wDq9FsyVdzZFY46+wcaeNG0PHgw/GX0rnZnI2dv7rXLMqRUwbS1dcGOY4NG44VS/pRzs2b6QHyhNGLP2N8to/ffqYoMf78cN7Re7P+ffdu37VbSR9PiKcJo8e+dWQNG6b3Tt2oJw5snPbBNxGTTimDfgQwo2ntK6DMcaL2DNOwlWrVlFyBDxiEPSoUaNi/D7oMdFxD6EazEA0yH78tefdNVp38QMHuJd1+vTpowKaN/3kSi8am3VQn17008J5FHkqIkHJwJfKQ6QkyAlMmjyZ8mfPRqv6daezsya5hJwvzp1Co1o1pTy5c1HowQP04e1blx88+H3wrp8/fsihEHeQNAqNvhZ99AC9cX+OHI4I+oLebkHgPEGjcGO7/kqClCGXQW/Xx48fJztyxuQVDKiEpzt71qxYv3/mzJl8G4BM0NDUaZH23DNgUpZ99MqbN7Zkofr+Ej7FP/d1webSN+jkMSNp/46tTiUDjb2J8X+Murp68Txdu3qVY+zojRIWFkbnzp3jikgkO43A80XJu/nz8QX+Vtas2aiajzdtG9qfzsycSFcSGNrYqn5P8Xx5yMfXVzkHdxN9/XxUrwXi9ontUeM93rv1Z+569zWQNPpx5Mubh50hi/F1qNz9Rgg6fgSdT5fWgfxAUCC0WXEgv6QAZh6yhC5tWtq2ZUus34++1ZD+oPMexm1pOKHs/2nPP1rz6F27dnFYBINAWzZpFK9YNDYkQiQDe/egKWNHcc+Gy2dOxkrM+jgmEDNimeGHD9Da5ctozIhh1K51AFWtXIl8fXw4+Zk7d24exYRhCfh30aJF+RDat2+f/bkguYtwFW5FrjocO3TsyJuwSnEvWtm3G52aMSFe4Y5IRc7B44dTq0q2CjRM43DX5B1cohDTRvFOYicNN69e+VUUsfTqEkj51R7De2nqxw6gMU4aIej4hTe66a/imTNneLODAAwx22SFDRs2sN4ShHQ5MjLW73/x4oW9Pwc01Ib+AHm0548+AbeNXmf79u15oRUpVEh5BoGxkrFOyDBsRnQ5Wzx3Nh3avcPejS4mctandVw4eZx+XreahgQNoJrVq1P+fPk45JJHvSelS5Vi9crAgQO5nH358uW0efNmLrLBrQebonnz5vz62L3Fjx9ZK67rovHcjhw5Yp564RTgrXNFJ16f3LloaPNGdHDsMLo0f3qc1R0X5k6lkAkjqGe9WpROvZeQZ22Jw2HraiC5iITiXZPe29VFLCsXL/wKPOhA9qCxb0ztfnV5a0YhaOcJGgMdd+mv4pw5czh0gMb3SVHSHRsQU4auGcqM9u3a0ds4Tm/B1BTErFHSrecEldXVXoN/VjYyWkbj2DH2uBHqqVerpr1jl9FAyiDjYQP60cSRw2nu1Mm0ZtliOrRrB11URAvvCaQbEzHfV19Hdd7ebVtoUP++VEaRMDzifOpv16lZkwYH9adVSxdTyL49dONSZKzvyQeuGvwc7XDCc5k+fTqTOjzqpUuXcjgkIcBIM0xlB0mn+eEHquTtRdM6tKYjk0bRZUXUjogZnjZi1wfGDKVudWtSBnVLwYbG/Eo81iRBVBQrPxIrNq0rO5bMm/PVtBydPHmy+VW+o4UThXidJOgCuvYZcUp4YAjyoyFScgPICWEXVAeiNeiGX73hWAG9NBYOYteG6eGDDbeItMrOGiV6w4cP56s8vNdp48fSTwvm0cJZ07lR+9plS2jbhrU8Ffr00VD2km9dumifaReXUAYaD/28bg21at6Me53ky5eXWjZrSvNnzaAjB/Zxj2Q9Bo2Pr549jdNzRZgALVqnTZvGPUsQBsGtCAoM5BTwOroiCQdPum3btvxegKjTp01LlYoVpUnt/Onw+OEcnwYZn5s9me30jAl0bMoY2jCwNzUtX4bSKs8Z7wmKjhCGSmq8f/OG7t+6nmgkjTWSksvBeyqCRqIX/DF//vwvIpPK0glBOx/esKsYbty4QYULF+Z2ohcuXEhW5IxEF672uO4z0TZoQPed8AIPHz7MRIIxXRh0q2ElaZMeNGuFfWr8m2XKlFF/LxX16dGdPWJds6wTsU7Gzigy8L2YDt2ja2fKkSM7lVQENXr4MArdv4dJWydk88/By4vtADtx4gRPlUGICu8jQiJou4rYO8IbSIK6Ms6LCk2EVGoqbx8HJ4g6Xdo0VNWnGM3s1JYOKk85dMIItv1jhtCU9v7kkz8fH3wIOSERffTo0eSTgAZJJ6InfeXsKVo0Z2aK1EF37dCOsmfLxrfOtV86T7ckBu08QWPW4EZjcgyx3Vq1atGrV6+SFUEPGjSIQy84nYt7e9MBdcV2pnoOvTny58/Pniri7BrCdW2mZtBFR1tZiO2CeLJnz0YbV6+0qykSOpGkbYA/5VKPZdTQIUzWOtk73NzKNq1fR2PGjPkiPAFvGAcqGqWDlFFghO87e/ZstAEHuCEtXLiQIiIiXP7+oF84ihPQWEsn6izqQGxWoSxN7RBAk5VX3ahsKcqUPh19q8gZAx8Qp0xoqCUxgJL5xFJ46J704jmzUhxBd27XhrJkzuyoUOWGsu+FoJ0jaJxo9kmvqMpDbBdVeskN69at40QSykjnzZ5NL54+dernUWyDknWQB4pXzNcuij5t5abRQ2zdujW/LvXq1I6TEiMuSaPRw4bSmuVL4+x9ozF87Zo1OI6O0Iseonj06BGHMlCIg6QpYn/ooWIVwkDYBt0AHTWYcgUwMAEee/ny5dmTSp36O/aoEc4AaWdWN6CuXbtyeMRdRTZ4D511OBBOupNIwxLwfkMuueLHBSmmJNxY6o09hlF4JkDKmloI2jmCLkvapG5ce9u1a8fhA6gDkhtwNcecQXjRXQID6YHyvJzp2IZNiqpIeOCGoZZPdCWHKezThgwTzHEFh2cKWd+SBfNc4kUjVOJsWGT4oIH8+JG8RDMaGEILuBX079+fS9WTQ0MrvC94LEOHDuWGVghlYNPWrl2bPStTM/dEyvv9+jpg+s/KlSudem1QSo5+2YmpkcZBjfayaJbl6XFpnuzdsjlLUyFRhV7enLJQ9n9C0M7FnzsZs/2VK1fmDQUZVnIE9L14fLgenzh2jPscxzkBpK730AjDE4aiQf+0sorGRaO9Ln9SNo20ftE4vPSeHs2aNOaNlRSd0k4dDaVyZctw/BYKCoRscOigEVRyUtxwc6W3b1npgZwBT0xXHj5CK/BkE9IKNS5AWAdxcT2UhTAK8ivR7tvq//DykEx97UAJhMrDezeuJup7ipzDrs0bacTAAR5N0iDolk1s7UZz5crFNyQTQkkGxzpN0NONxR8gPmx6i2bbyQK4mqMEHd4YFBxI6MQVIFl44CBZhAQMaGJB0LD/VbZb/yZ43fAEfRUxnk2iQa7oUTFh9CgOHeAmAe/ZVQUoriZokN6ECRP4NYOhoyB0ziDoxPby8ftRso8DwVEFJfTjWO9oLo/XES0DMHDYLPVDabg73tujB/fR5DGjPJak0bC/Ud06/F7jdUWYzQTEFaVZkhMEjW5uP+uvHhJKkGOBABHXTI6AZ6RXOU6fMoVeO6Gbxabt3LkzE/TUqdGmXXU0Lxr6tbvfYmMCFfHvQmpDHw85RPfcTNA4ENat+In8fH0oq/JKQdLwVCzaOiaLEAfGkSHZrKs14EUj0YsCGXdUC8JrrlevHvdhQQEPZlga5JV844D3jCIfhIcw5xKhI8zTQ5kyujnieaDZ0v0b7undgSIlFDdBW+9pRA0PumbVKvx+47V8+mWOaDNJu1GnCBrXjRD91YP3ABkakjtI9CRXYKo3SHb0iBFOJQqx2VAdiJ/FlHAD+jsgaLw+h41xTFzf8ubJQ0cO7I1RceH6a3AkzZ42hXIrQq5TswatX7mcqlSqxF40FBsoRElOABHCW86cOQsnB1Ft+J0iaEgWEZv+4ERoKr7AQYCGPQEBAezR4TCD5BAH7RvTzQuHN5LICBVBCYM2Aki4grghW3yEtqVueL/1uDTaAowa7FlNlkDQGHSBNWmqNbCXIpCtIEwIOI4E/Vdl9uoAbCjIY7CJkmN7UR3oYgeSHaK8MWcIGl6brsZARZ0B8/WrlylZiIzzFaOKhOetFShAx4IPunXDQvGBPrvoxXH22FF6ePMa7dy8kQoXKsQbokKFCtw4KTkAIQXozP39/Vm1UTxfXprQpiVly5RR3UDS0bJly5ggEzPMgcN49erVnEvBvxFvRqESinayZcvGtzDo4q3i9vr3o6K2YsWKrCfvEtiJ9m7fYi/Jd8uk8CPBNG/6VI/xpvEYixfz4vXYo0cPq7dlDMnIK6cIGo2C7IPD0JQf1xMMZE2OHez0aylvfLUIxo0ZQy+d8PSNHjQ2n1EgomnB/ZT9zhCDzqupPBggFlzTvYoWoZNhIYkeg8bvRyXhsEFBnGjr16snFznoBIGPyxctZC01Qj4o+DA0gkqyEBRiuNCOI5OP0EafhnXowJghVKuELxM2hvii3Dyxk5rQvRsKkuwSQDw2EC+UL/369Ysx34J9AMlgJXVbQU+UPspL5PBWHCpFXfX+7/p5I43X5hwmZ6LmTnZ58nBRlymEqCNQCNo5gv4PKMjs9w/lYYCgEYNOrgSNays2Czb+j/Pn02sn5Vq4voKgISe0SK490ZKmWQwSRPs9DaQOIvRW19+TYaGJukF5cyrPGb05smTJrD72481q/pv4/7yZ07l6SydpXMmTkpyhs4beHI+nZMEC9POQvlxFiGKVDFqJPiRvSCImlSQQyWaQCBKEqCwFaRva0H75/Q8e0JSJE6iYlxf5+hSnuTOm0bULZ93mTSM2vfanJfbe0smNqBHeCGzbmotUEAZEAtbsWymrIeTsHEGjB7R9UB9KM1mlEL0UOlkBHiISOfAod23f7pSKA0BCTdflwouCMsNCk4upMp21E9+uB8PQXHjuJdA34mjiETQqBiG9GjN8GD/PoQODmKxj+nsg6Zw5c7CHipg0nqf72nbawho4PFEaj5hvKnXTyJwhPVcPhowfTofHDaO9owbbvWh0FoSHaxGndKvSBDI8KHvQnAoJZEfeNMeo792hsIP7qVtgJ84F+Ldo7rZchP7eo+cLuuIlN6K2SewaMTnjZoJD2gTEIvMJQTtH0L9FaFV/BRGTA3mhICOpr8qOAEJFHBgkeUFtro9OJptACBPGj+ewAMgWcj1oo3fv3m0mC/zih7oOGkAXPHjfFcqXo1PhYYnqQU+bOF6RRhbq27OHpedsZSigKVggPz8v9L6GxC2xcwkgLsSTQc6I23bp0oXzGN+p96hDjSp0cOxQJmcYiHpBtw6UI3Mm/vqIESM405/U+m148gjvoQcNbo87duz44nDD83ysCFrXLa9W3myZ0qXYm0anQSOJuoOozxwL4wIXhD5AjnpnxaQk6FrVqtpDpBYqMBDKP4SgnddB25u2QlaEKx9Ia8+ePcmOnOGloXMaSLJj+/b0SHn58bkiP31wj3Zs3sAFJxnVdRu/D54qmsXj5Hf0OxGvxPdWV97fibDQRNmA8Maw4XGAdO7Ynq6eP+PU5JXNa1dTqZIleKPgIEO8F2XtiUGC+J24fYCc0QcEYSNbaXdq9pS3DxvAzfh1gtatS+3qrOiAp4WrsDsKV+ICvPc4rPXDzaiHxlBaTA7XB8+ikvREaDAnbdHpcPL4sfZOhu5S9sAunT7BE1vmT59Kw4P621viJgVZl/D1YecANxKL2xu0oH8QgnaeoNvoryA2CnSreJEterkmOQ4ePMg6bRwgy5cujXMf6GhusfKSoWkFmSGGiCRbDXXy42qG541qN4zHstBw8nBaEHTNGjUoLPgge1KuJueDu3dQMa+i1KBuHTp/4pj63GWnf0fYwX3Usnkz1mwjnADCQXc7tPNMqLyNh7AqYobXCWJGrgLyQ8S+WeusrLJvcdo4qA8FMyErD3rsr4bPbR0eROWLF+PHBm8L+uTEVnXE+fBW7zsKVqD0ANHo1YdoyvXg9o0vXmusIQxWyKle45FDB/MoM3dr4/E48HcR/kD727nTpvC0eF394Q7C7hHYkQ8qNMFCPx8LjJYEYfxIuji4WX8V0YQHJISG+EkZH7RK6qDogCVl5cvT5YsXnepkp5PLs4f3vxgtFam8kFlTJ3MBiO55NmzYkMLDw6ORBrwqvDZVKleiQ/v20JVzZ1y60S6eiqC6tWvxOKvQ/fGPbeLnrpw7TZPGjVEHTkF+TrB8+fKx/AkHHYgorl4rXgN4RFgPOMThWYKY0Z8EQxDgCeuvW906tWnrmlUUtnENhSyeT8FzplHwzEk2mzuNQpb9SGFbNnLj+rzaaCS8r3or1ORA0jiAIKlEyAN5inBuKfDesuQb7xvIcfyokUzSyAW4Sx/vyKvG48FEcQyNWPfTUkXYk2n88KE0tH/faKRtHDoRVzP/HMgZ8xYD27ahDOnTc4jUOG5NF1ApayDkHD+CRlzI3vhZ73WBzWNRS58kwDUafTD0hjvoZPcmHt7z21cvLcca6V7IseBD1KNrF4794iCA/hVNx/UuaGPHjmWCrla1Ch3cu5tOHQuz94Z2hSEZCG939bIlPGXFFZt1345t1CbAX3mEWZkMv9U8ahxAqJbDIYSEMDxihJDgYcNAxnrvaHwN7wHi2UiiIQEJokc4DOEMeE0IEXXu1JEO7N5J509GqNfmKB0/EszzFI8e2MdlzNCOnzh6hM6pr188dYLGjxnN5d/4HdAlY7wa/m5yIGkAxT+4GXh5edHa1ascxpl/JekRNG7k8CRpAeBoTeuPDR0YT4WFUPCenbR9wzpas3QxtzudPWUSTR03miaOGk7jhg3h5CN6gowI6s8fMbYNhlj3lLGjadbkCTywYvmP82njquW0Z8tmOnb4IEtBcUhjDBoqSM3+lbKcQtDxTxTaW9dhE6JhEpdS/9pQKMkAvSwKUxCCwAJo7e9Pdxy00ozRK1Kk8/D2zVg9T1sCaClVKFeW/16aNGn5qouS4AULFtjKWMuWoX3KOzmiFubV82ddEtrYqq6mUAYM7NfXpaSP34049ir1nJo3bcJeHggRBxA8XiSEUdqMAxCTalD2jIQpCjxCQ0O52RG6z6F3CVQOkM9B34zXAWsE70tFdaOZPX0aRRwJ4Su/3qkPBTb4P24aeAxol2oMC52NOEb9+/bh7md4TDg0EAdOTiSNEAcmDKEX+JTxY/nxOyJpPGckdJOanGM6sI0DJvB4Qd4YxYX+1JdOn1Se9zE6p7zvc8ePskWqgxRxbujv8X34fvPAilvqNWnaqCH9/e//4DF5FvFndF77TyHo+MehWxvVCtCHYvOBqN2hh8ahYCxcwNUbGmWM3MIVE54zCAHJuVMREfTJyYQXft9TJ9pGIuyBQhTIqXCbAJlBetixY0cmJPTi2LJxPYUeOkAnw48kiFCxyC+rxY/QRsUK5dWmCHe5B3b3mhZCURtt/eqV1LNbVypZwo+fG15X3Ar0QQi4ocCrRVk0QhfwjNNpBIrv0b8PJF1JvTdjRo6gg3t28e92Nv4KskOytXeP7qyN5inhymNFCAZee3JIHAL3796hrmotoP/J8MED46yq8SS7ayBxR+bIAUA4rkD+/Gqffu+oTfF0iT8njKSzwlk1VmDhWgcyQkFBYgJEjMw5tLvwVNFMB1KtkiVL2pNckG01bNCAjoWFcZLP2bjzi8eP4uV5wgNcNG8OS6m+1WKsMGzUxQsXsAcdemg/k1N8NwZCGZg/CA9txZJFLukzHdMm/EUZPNoQtakWzZ9HfXr24CEAXkWLcgIWAxHweoOEYXi+eB9AyChxr6oObYSBliycT6EH91Ok8rpuJKD1KryvU+qQGzIwyD7KDH0zcFtB3sGdWm5dcgfHAH2s0TwMw2Sh+kFz/YH9+tgqOnv3VN5kyiPpeK1ftV6Rv+EWCMpxQZ8ViwKVukLOCSNodJhaHS3lOno0e0voNZyYWlo0aDJ6cnZTfxtE4VO8OI0fO5auXrpEHxy0jYyJnF8+fZKgjQSixvBWDHXFgQVvHotxxLChdDTkMIUokjoafMh+tY9PYrCS8pxxRXT39RhjtyLPnKTjR0Jo745ttGbFcpo/eyZNGj+Ohg8ZTEOVtzhu9CiaOW0KLV+ymHZu/ZmOhR5mUjaHKxI6uOD8yeM0ecI4PgRA0vCoUZaPpu/uqDjE7wch44qOQ+pvf/sbDRgwgF4/f8ZTVfSeKFBqoFquvyLpa05IIFOq4XBuotYu9iz63FiohDCtSQbFuiDM0Ug77exeNBrCg4wwwy6xgNgu1AXw0kopr7l0qVJUvlw5CvD3pzmzZtHJ48fpmTognA1r2Mj5sUs2EKsizp7iJB48KBwmCBGsWLqEvWiQdIS6qkMH66z3AQ8doQRXzTqML0GCrEG6VxTpXFLP9dKZU3T57Gl77BhfByG7Mj5uNvytteqQQBIW6w5EDdkjCloQm04MosbvQ99izEaEakNXvBRVXvz2LZvpwc3rXzSuGjVsCK+D/n16pchwhzP74tDunZQnT252phzctvHJ3wlBu0bNccr4yqL3BDxGhB8Sq1PagwcPOL6LK/SWTZvo8oULLKG7d/s2PX/6lN7HQ3qFUUXPHz9y6cbRK8gWzpll9/IwuPbH+XPtJH36+FGnCAzfi3LhWjWqizdmCHmEHTpA/fr05gQmXmduUOXlxYVCKKBCWCyhem4oVE6dOsXKHD8/P17n+Fvwnps1bkT7d25zrNhQj5E9aUXSUC8g9v41vncIz40bNYIPNHAEyvzNW1FZK4k/u86L7mNO3jVo0ICvL4gPJ8YcORA0NgiutDu3baN3auO8f/eOE4bx8ZbgaSNmmJheA1frlSjBGxrTZ9BEBwSNpCEkZs4QNHo8/7xujdub/yd3g44bCc0WzZpy0YguEcS/oTpB0RCqEOE4oKwYhIt4tXnN6IU1kEpC/gV1CuSFTZs2pdy5c9uTn2mUBwjlzoLZM1nREON0dXjSipTRwAr5CFQRfm3vD1cxnjlJVStXYn5Aj3aLpC5GqmQScnYdSafVaubtgNQKIQhcYaDucHVmHbpa6I3RrObQgQMJ+l2YH2crx038q93hPbt4cbKuOHt2Gj1iOJM0vGmEB+LTX0HMIjZ94jitXLqE/Fu2VOswL3u6IFQkbXGoIwSCxksoMx84cCAPYpg7dy7r10HEyKVAs41ENBLPIHj771DvHfIfKDyaOWUSjzGLaxtRnsp94Sx1DezI7/+yHxckWYFKUiUH169aTpkyZeTX0EFriFUkE1Rc7kX3Nkru4IFgwSNGjMUNTawrgT4ReIOx0c4jax7POOLrF8/p/s1rbo2/HVUec51aNfmKh+vu4IFBdHj/Xk4aurLK8Gu324qoL6ibydaN62nooIFUo3o1nmqDNQmS1RPLIF28F7oChYto1NfxeaOUEDJCVI126tCeVi1bwlpfEI6zByUnedXjatKwAQ9O2LNty1dD0jg8O7ZDX5xv+EZjMYEJnlwzCW+4nqT/ToYxWACqydDLAYsfRIqxQK4CZsVh49StU4eexkMtghJchDSSwgvFZjxxJISz2Nj4OGj69OpJB/ftofDQw/FSdojFTAooDEJBzJYN62j65EnUvUtnql+3DieXixQuzP0gUPADHTcaTuXPn49zBZAHtvZvRaOHD6N1K5fTibAQzincv3ElwSofHNRoUFW9alUu8kjpNyI85+B9u1n7jHVvGn6hA3q7H4ScE8eLrqzsmbkXBspxQaZI2KCYIKHAUE+9sftERdRRToRP8L2vXzyjB7euJ/lixdU4oFVLeyl6186BtH/3TpavJdfKspSQTLx24RxdPH2SW78eUSS5b+d22vHzJtquDB93btlMh/bsouOhwVxaflNL5rl6GgqSZRvUdR9VmgP69EpUpUtyIegRgwexwwYucNBDG8UpMn8wEcu/RxlDHQCytEgagqQhSdq0aVO8Y9L4OTQfAqnhuno8PDzO4Yx3b17T47u/sD41uSxY6JkD1ZUZsXropdu1aU17FWFEHA1laZaQauJ710ZiNJc1u8OrHTygH5P0FiR9U2ioA6/jKbWmS/j5Mg+gsMwimY8+rSWFnBOXpDGvcINVb4JmzZrx6YnKM7QWfOrE4FadnKGZxM/De+7Qvj29NPTedUDNXEWIbnR3k+Hix8KFVrp3j24cG4WOt0XzZrRr2xYuB7/p5jaUYu5//9FEv2zp0hzyup5Cw1u4LUydMI7XN1QwERERVpt1l7J/E4JO/FBHegg5rKRxyIzrlXXwqtFU500cxk+BzNGEKac26BQlxtt+3qwI+rkjl5nVGc8ePrBs95jcNik25sihtkIG9EZuWL++en6buPPdLSHpFK9sgBoEo8f2bt+a4rxorG9MlMchBO+5a9euVoMgPmu9fSQ56CaSzmVOGuo9CyBlQtJQn0jSqFEjbnYfHBzMnjbi1jA0QsJJi4pEDAQAsYOcEdpYMHcORYSH0ZXIizy1whjKeK8I/+mD+8memK26mkHfjOsubhpo8L95wzo6rRb3LRc3+RdLbtf/IzSgT+9EHyqcVKG8KeNt3jMcLJThWwAy3e+FnN1L0hmV7bCKB6MaC/0LIF36+9//zoSEf4O4S5QowVasWDEOZ+j6U3z08/WlebNnUYRa0OGhwXQ0JJhePH9Onz9/ojcvX9Dje78ky1CGM7Z4/lw+hKDZRee3datXcrWheNIpPx6e4hKD6rA5cSTYHnvGDdrBGLVx4j0nDUmjFHyesndWZbM7d+7kZimorNM9ZHjWui4Vpy6I29fXh3r37EFbNm6gsOBDXNihl0pfPHva1rOZPY/IFOFRrVyyiAe54vXAkNGVPy21kbR40mIetpbRahV7GYVrJ06csCJnTIotJOScdET9F2Wd0CXU6t3BRA5MxYC6Aw3e0Q0MnjTe1CaNGnHfih1bf9badB5gUjYaCjxupDDFwz2WYK2gYl5eTNLozrd44XyeOCKJQzFP0j2jGOfbb1PxdHsH6q1VMhg26Un6N8r8lO01dr9zhJEjR/KVqH7dulxlZ0XMRjt34niKXOA7N2/kDnjob42CivlzZtHJ8DCR4Ikl/0pOddvr1rmTrUGYcjDQ6dICUAhUlfBG8gl5/FXL1h7W3hxL4CqEqq5sWbPS0h8X2sMZjiwletE6SR/YuZ0qlCvHCx1VWDOmTqETopMWS+bKlJ/XreaBEghTQgTgAPtkrFXyJOr/UlYGzrKmf7ykCdXtYQ90woMX3aFd2xjJOSV70cbxQNWq2GY+Qkc6cfxY7iV9Q0haLJlq+xvUq8sDNNBzA6osq44L0nfDM8j6T1ovj6bKXunvHqZAo88uvEYoGY7EEuZgL/ri+RRL0pjQonfCg7pl1PBhdCw0OMU+ZzHPXatzZ0yjdGnTcoIf7V0d4LBW2CZk6CFk/a/K7O/mixcvqE6dOkxIaG4TWxwadiYiPEUv/DD1HNGo39YJLzMNChpA4SGHxZMWSzZr9HjIISrp58e3X4wfg1rLqsuvshbiPXueN13dGJteu3Ytl0AXLFiANqxZHStJhx0+mKK7wWEDRIQepkYN6kfrhBcWfJBHTAlJiCVlaAOOAoYDw4FAv3YHsjrSxAL/LeTseSSNWvwtxhLvmjVr2rxo9cbHxYs+efRIiu4MBpJG/4ZWLZpz8Q7CQBj1hMMJ8/mELMSSSrWx9McF9uEGmNfoAHDAaon37LledCVjLNrmRafjWPTalStiVXSEHtrPE6RT+lXywsnj1KFtG86SY0pIrx7d+fljaKsQhpg7DZ7zgd07qWKF8hzaQGIQvXccYKMWzhTS81CS/rOyNcZYNBorcQe7OCo6EJdN6TI07ikdEU4tmzeze9J9e/eikAP7KPLMSSEOMbfY5XOnOUHfrUtndhbgQe/atcth3zNlpcV79nwvGm+ivVXdli1b2EvE1IvlSxfH6kVzwvB4eIrfHAjlHNyzi4ekYnOApPv37cPP/8KpiBTfBF4saUMa59Ut7qhyhmZOm8I1C8iLDB061FG/Db0h/++EnD2fpP+obLn+rmK6MvpJ4/qEKSTBykuMjaAhy8OU55S+Uc5GHKPd27dR0yaN2ZNG4nBw0AB+DfC120LSYi42JOJRLAVHCcl7H5/ivDdr1KjBE48c4IJM605ZXnQxTM3S3100VoKuMkeOHHGqLoRhfFRKbjB0V9nF0yc4ebpr21ZqyOqO7yhz5sw0eKCNpNFk6bY0WRJzgd26ZPOaoRrC2tq3awf3LodqI2/evNwy2AHQLK2lhDZSFkljhNYs4xDali1b8knduFFDOrh3d5zi0edPRqRogkZS0JYcPcBNperVrcNXTZD08KFD+Gu2xv9C0mLxDGeoW9ilM6fo2JFg+77CLRaJaXShhBQWQ2AtxljpWKzlloTcUhhJ51F2W3+XDx06xB50pkwZadaMaXHyotGeNCVrhK+cP2OXHyKsg0ks9erUZpLOmjUrjRs9ir8O+aF0whNzlpjhAKCtgFHiin+PHT2SsignAN5z586deRiHA5zWesOL95wCCRoTfofai/c/fqTevXuzF121SmXas3N73LTR4WEpNmF21UDQTNLq0Nq6eSPVqFaNNw+mWEydNIG/JyIsRKoOxeIQyrjASiArYoZNmTiBcufOxcqqqlWr8mBoB0Civ6aQc8om6bTKzunv+Llz53g6OCZhjxg2NE5eNBbVpRQoPUOI49LZU18mSNVrsmn9Wtal8piwvHlp7qwZ/DrgmipVh2JWiiAk/86dOEbhoYe/3EPKdm/fSgMH9LfPBvX29qZjx445nPOsNUP7rZBzyk8Ytlf2SX/nJ0+ezFd4b+9i9POGdXHyorHoUuIVH0oNSxWLIul1q1ZQ6VIl+caBTPuWTRtsJB0anKJL4sViPtSNST/cwJD4w+0qJmcHOZ9mTZqwY8StbwsUiEnvDGySZkhfD0njjd6vv/P37t2jihUr8hW+S2CnOCULU2IzJRw4KMpxKDVUG+6nxYuoXNkyVL5cWR5Cqx9mKC64fE6qDpMDYTpr8fGOsVauXzjHMWUQMsJ+WDtxcW5gh/bt4dwG9lyFChVo//79MZHzSWVZJbTxdXnR1Ywl4KtXr6Z06dJRnjy5acWyJXEKdRxJYf0qcB2NS3gHOumdW3+2bC7lzqpDd5BRrGSlEZYjgyTRyiDXRGwWRHfLZPgcYvto/coW+ashnITbipVhLUKrf9nCELrCe4O2BWa7eOoEq5NAtGbDmoAjgkItmx3lWDKS5ToZQ4HhrGFI8+6dO2jRokV069atmMgZSf1SQs5fH0mjeGWJsXilibpy4fqOxkEYjRUXTwCLNSXogrGB43IoGZM7jr6GjW0joshoZGRFRDeNRHTRSSI6+6XpRAQ99xfGRHSchzF8aceYgKDz/sKOHVUe4hFWrpgNBRYRR0JYI/+FKRKCV+nIcOsA0R01GXTB+iDjMJPx59VrzF/Tfl43+8/g9+D3GywMhs/jManHdkyzcIMdDztCEcoTtrKTeG0ijrOdOn6M/4+Pp/HaKZI/f+Y0XTx3li5fvECXIy9qdoGuXLpIN65eoZvXr9HNa1fphrJbN67T86dPY5LR6bijrLaQ89frReczyu727NnDtf9VKlei/bt3xjnUgTJoj+5/oEgNpPBFRSX+Hw/viEMeIKHQ6ERkNPvnmFQO2MklmmkHgeXXDBZm8fth8NLCQ0MMFswGYjp+1EBGR3+1E4qMT4GIThhMI6Yzyss8d/oUk5HZLpw7Q5cunLcRlGaXNLtyKZKuK5K6wQR1hQnrumYgq1+UB3nnts1+Mdi9O7/Qg/v36OH9+8ru8b91e/zwIT198ljZE80e2+35s6f08sULevnyhe2jwV4rR+TtmzeW9u7dW/rw/r2lffz4gT59+sQG9dPHDx/4I/6P4a0g2zgQrjO4pd1yhZy/cpIOMo7GOnz4MB3cvy/mWBqT0K+EBJK5HlOSDJI8Zy2ePXQt7fqVL+ye9vHK+bPKcwq1kdeRkF8JTH1OJ7ET4cqDPAaPKZwJC0R1VnmjNs/pFF2A93QWHtQZilS/z0ZUBrJSntRVRVLsSSmSMhoI6vbNG0xOd3+5zQZiun/3DtuDe3fp4YP79EgZSOnJo0d2e/r4ET17+oRePH+myOe5+virMRm9fkVv3rz+wtD0/f37d9Zk9OFXIjLbZ2VRBjIym8AlgFojVFlJIWchadg3ysKjDTdTngGI5qjB4zqmk5dGXLATuPopjwsfL6vvf/jLTWW3otkjZY/v/kJP7t35wp4+uEfPHt5X9sBg9+n5o4f0QnlCL5+a7Qm9VmT0WpGR2d68eknvFCG9e/3aYOr/ipDewzN69+5LUyQFzwleFZOZ+hn949u3No/q/bt3duKC1/RJ95o0z4m9J92EqATxB/JBh5R1U/YPIWeB0Yuup+y1maRBVExWb2z2BoSniAuk9StxaVdARV7RyMpEXGRlAsHXiyjNnmoSOkw/+nchZoEVSWPQ7ArZM4JEvrp/cmDvNQfhlcFea4bp9I+UPXBgyKFcVXZZ2RWTXdJKo8MNdkyzcM1j3aFsu2Y7NNupTSJaoSXSdVtqsHnKJikbZ7Dxmo1S1ldZd4P10Az/bqOssbJGygrrfTWEmAUxedFFIIkWHnGph/RRG+hptvcaCT13YI+0DP5tzX4x2C2NfFANetZg+v8jtAnPB5QdNNk+zVtbo9lak/2kbI7WZ3iGZjM1m6YRT5DBBhoMV/PWygI0a60ZyKiVdkurZrLqmlVQ5qPMS+u6qJu3ti5zKsuiaYF1y6Z9TK8slbJvTZZKC9/9j7L/NNl/aR//VVMz/cFk+Nzvlf2L1h7ByoRQBW4l6d8o66mRR0KJ6bMDe6/NUHttYS+VPVZ238LQFPe6sosWdkET8gdrxGQ2ENU2ZessCGmN5g3pBGS2CRoR9TVZP2V9lHXUpik3t7DGGgmVN1gFzcpp5FNAWX7to9FyKcugLJ3J0mul+iCf/3Vgf9VmUf7Fwv5sIJ7fWthvhHgEguRL0n/RSAfXt8kaQemmX99GauTUxWSdlXXQiKmOpt80Wi2Dp+RtsmKapwRiymxh6N71nbK/K/ubhemk9K8W9hfNK/qtRkxmE1ISCAQeFe4QwhIIBAKBQCAQCAQCgUAgEAgEAoFAIBAIBAKBQCAQCAQCgUAgEAgEAoFAIBAIBAKBQCAQCAQCgUAgEAgEAoFAIBAIBAKBQCAQCAQCgUAgEAgEAoFAIBAIBAKBQCAQCAQCgUAgEAgEAoFAIBAIBAKBQCAQCAQCgUAgEAgEAoFAIBAIBAKBQCAQCAQCgUAgEAgEAoFAIBAIBAKBQCAQCAQCgUAgEAgEAoFAIBAIBAKBQCAQCAQCgUAgEAgEAoFAIBAIBAKBQCAQCAQCgUAgEAgEAoFAIBAIBAKBQCAQCAQCgUAgEAgEAoFAIBAIBAKBQCAQCAQCgUAgEAgEAoFAIBAIBAKBQCAQCAQCgUAgEAgEAoFAIBAIBAKBQCAQCAQCgUAgEAgEAoFAIBAIBAKBQCAQCAQCgUAgEAgEAoFAIBAIBAKBQCAQCAQCgUAgEAgEAoFAIBAIBAKBQCAQCAQCgUAgEAgEAsFXgf8PWIqrjlHI7dkAAAAldEVYdGRhdGU6Y3JlYXRlADIwMjQtMDMtMjlUMDQ6Mjg6MjUrMDA6MDBhM1Y7AAAAJXRFWHRkYXRlOm1vZGlmeQAyMDI0LTAzLTI5VDA0OjI4OjI1KzAwOjAwEG7uhwAAAABJRU5ErkJggg==', 'aaaaaaaaaaaaaaaaaaaaaaaaaaaaadsdsds', NULL, '2024-10-27 02:45:14', '2024-10-27 02:45:14', NULL);
INSERT INTO `posts` (`id`, `user_id`, `title`, `image`, `content`, `posting_date`, `created_at`, `updated_at`, `deleted_at`) VALUES
(6, 4, 'aaaaaaaaaaaaavbbbbb', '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', 'aaaaaaaaaaaaaaaaaaaaaaaaaaaaadsdsds', '2024-10-27 02:48:06', '2024-10-27 02:48:06', '2024-10-27 02:48:06', NULL);
INSERT INTO `posts` (`id`, `user_id`, `title`, `image`, `content`, `posting_date`, `created_at`, `updated_at`, `deleted_at`) VALUES
(7, 5, 'phantuan', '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', 'tuanphan', '2024-10-27 03:02:53', '2024-10-27 02:51:59', '2024-10-27 03:03:38', NULL),
(8, 13, 'abc', NULL, 'ssssssssssssssssssss', '2024-10-27 02:58:35', '2024-10-27 02:58:35', '2024-10-27 03:04:25', NULL),
(10, 13, 'phantunwscsw', 'images/posts_title_image/phantunwscsw.png', 'jnjsncvjsdcjsdncjnc', '2024-10-30 09:09:48', '2024-10-30 09:09:48', '2024-10-30 09:09:48', NULL),
(11, 13, 'abvsd', 'images/posts_title_image/abvsd_1730358806.jpg', 'sjdnsncscnfdf', '2024-10-31 00:13:26', '2024-10-31 00:08:19', '2024-10-31 00:13:26', NULL);
=======
INSERT INTO `posts` (`id`, `user_id`, `name`, `description`, `created_at`, `updated_at`, `deleted_at`) VALUES
(1, 2, 'Jaeden Halvorson', 'Similique facere quia a ipsum ab. Eos omnis natus totam laborum omnis nobis. Odit minima veritatis doloremque excepturi.', '2024-10-22 10:23:26', '2024-10-22 10:23:26', NULL),
(2, 4, 'Christelle DuBuque Jr.', 'Eaque qui facilis eius voluptas. Facilis minus laudantium qui aut. Est sint ut dolor voluptas dolorum qui repudiandae est. Quis atque est placeat optio.', '2024-10-22 10:23:26', '2024-10-22 10:23:26', NULL),
(3, 1, 'Price Mayer', 'Aliquid sed est debitis perspiciatis officiis. Provident est sunt delectus eius perferendis delectus quia et. Sed atque atque excepturi maiores. Quos nobis a omnis velit rerum. Et consequatur saepe est suscipit earum saepe nulla.', '2024-10-22 10:23:26', '2024-10-22 10:23:26', NULL),
(4, 4, 'Maya Kuvalis', 'Inventore aut quos adipisci eaque facere. Quo quo minima molestiae minus qui voluptatum rerum nostrum.', '2024-10-22 10:23:26', '2024-10-22 10:23:26', NULL),
(5, 1, 'Gwen Huels', 'Harum fugit rerum sit reprehenderit voluptas aut. Est quia eos neque occaecati. Laborum architecto amet harum saepe perspiciatis ut. Quis sunt mollitia inventore libero dolor enim.', '2024-10-22 10:23:26', '2024-10-22 10:23:26', NULL),
(6, 3, 'Miss Leola Jacobson Jr.', 'Eveniet est tempora et. Et tempore maiores aperiam voluptate pariatur recusandae. Est itaque magnam non eum qui repudiandae ut. Ut beatae autem excepturi.', '2024-10-22 10:23:29', '2024-10-22 10:23:29', NULL),
(7, 3, 'Dr. Tyrique Bruen', 'Ducimus voluptatem non repellendus quod id voluptatum. Voluptatem eum repellat earum. Velit deserunt rem exercitationem libero.', '2024-10-22 10:23:29', '2024-10-22 10:23:29', NULL),
(8, 5, 'Marian Trantow', 'Dolorem nisi eligendi doloribus. Exercitationem cupiditate officia voluptatem rem voluptatibus. Rerum rem sint deserunt assumenda nemo in.', '2024-10-22 10:23:29', '2024-10-22 10:23:29', NULL),
(9, 4, 'Mr. Raheem Kling', 'Omnis sapiente unde quod ea occaecati beatae. Ratione est ab dicta dolore quisquam velit dolores. Nisi non veniam aut soluta et voluptatem.', '2024-10-22 10:23:29', '2024-10-22 10:23:29', NULL),
(10, 4, 'Elnora Eichmann', 'Voluptas ea odio exercitationem at ducimus. Iste facilis provident qui ullam consequatur possimus. Non eum eius porro et tempore. Magni illo odit architecto eius.', '2024-10-22 10:23:29', '2024-10-22 10:23:29', NULL),
(11, 2, 'Junius Feest', 'Quam animi explicabo veritatis eligendi. Repellendus ducimus sit aspernatur voluptas voluptas. In aut temporibus aut aperiam. Fuga voluptatum occaecati fuga alias quia ut.', '2024-10-22 10:30:04', '2024-10-22 10:30:04', NULL),
(12, 3, 'Arne Rowe', 'Explicabo voluptates aut et. Quos animi tempore aut consequatur rerum. Voluptatem eos nihil et ut sunt rerum voluptas.', '2024-10-22 10:30:04', '2024-10-22 10:30:04', NULL);

-- --------------------------------------------------------

--
-- Cấu trúc bảng cho bảng `post_details`
--

CREATE TABLE `post_details` (
  `id` bigint(20) UNSIGNED NOT NULL,
  `post_id` bigint(20) UNSIGNED DEFAULT NULL,
  `title` varchar(255) NOT NULL,
  `content` longtext NOT NULL,
  `image` varchar(255) NOT NULL,
  `comment` longtext DEFAULT NULL,
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Đang đổ dữ liệu cho bảng `post_details`
--

INSERT INTO `post_details` (`id`, `post_id`, `title`, `content`, `image`, `comment`, `created_at`, `updated_at`) VALUES
(2, 5, 'Illum saepe quis veritatis odit libero ut omnis.', 'Illo est vitae recusandae nobis ducimus. Nihil alias voluptate enim magnam modi expedita quae. Temporibus doloribus nam et molestiae veniam rerum nostrum. Accusamus voluptas repellat qui similique.', 'https://via.placeholder.com/640x480.png/00dd55?text=photo_libaries+repudiandae', 'Dolorum ipsam rerum aut ipsum. Possimus est quia ab quibusdam sint. Autem aut aperiam dolorum.', '2024-10-22 10:23:29', '2024-10-22 10:23:29'),
(3, 4, 'Rerum odit eum quia voluptas temporibus rerum magnam.', 'Numquam enim quae veritatis quam. Iste quidem expedita sed ut unde qui est quos. Debitis nobis architecto perferendis magnam deserunt distinctio.', 'https://via.placeholder.com/640x480.png/0022dd?text=photo_libaries+esse', 'Quae aut nemo facere. Ea nostrum error accusantium fuga.', '2024-10-22 10:23:29', '2024-10-22 10:23:29'),
(4, 1, 'Dolorum dolorem adipisci voluptas fugiat eveniet vel.', 'Sed expedita harum ipsum nisi omnis. Aut omnis autem dolor ad accusamus eos odio tempora.', 'https://via.placeholder.com/640x480.png/00ee44?text=photo_libaries+delectus', 'Impedit nihil possimus ut nemo. Vel rerum dolorem culpa minima.', '2024-10-22 10:23:29', '2024-10-22 10:23:29'),
(5, 3, 'Architecto esse quia vero.', 'Cupiditate ut autem dolor et. Reprehenderit dignissimos deserunt soluta magnam eligendi pariatur voluptatem. Reprehenderit est minima aut non.', 'https://via.placeholder.com/640x480.png/007744?text=photo_libaries+voluptatem', 'Nesciunt omnis veniam facilis occaecati quas laborum omnis. Eos ut repellendus minima.', '2024-10-22 10:23:29', '2024-10-22 10:23:29'),
(6, 3, 'Doloremque itaque non asperiores assumenda quam neque.', 'Qui expedita temporibus sit. Dolor minima numquam ipsam quae. Tempore officiis minus odit rerum libero culpa. Optio architecto enim libero nisi hic iste dolore at. Dolor voluptatibus labore sapiente.', 'https://via.placeholder.com/640x480.png/00dd44?text=photo_libaries+voluptatibus', 'Eius iusto omnis impedit voluptatem earum. Id autem libero maiores sint necessitatibus.', '2024-10-22 10:23:29', '2024-10-22 10:23:29'),
(7, 1, 'Aut libero similique facilis ab eos sed quis.', 'Ut distinctio earum dolor ut illo. Earum veritatis delectus et voluptatem est aperiam. A labore beatae esse tenetur molestiae pariatur. In et voluptatem perspiciatis et dignissimos qui omnis.', 'https://via.placeholder.com/640x480.png/00ff11?text=photo_libaries+est', 'Occaecati porro sed modi ad. Suscipit occaecati quia sint qui. Eum ea ut autem sit in.', '2024-10-22 10:30:04', '2024-10-22 10:30:04'),
(8, 4, 'Dolorum incidunt tempora saepe porro temporibus voluptatem totam.', 'Accusantium molestiae impedit adipisci et. Aliquam eligendi labore similique eum sed quae. Deserunt a ut aut eius ut quis non repellat. Enim eaque debitis ut fugiat.', 'https://via.placeholder.com/640x480.png/004433?text=photo_libaries+eos', 'Dignissimos voluptatem aut possimus est sint. Laudantium eos quidem eaque.', '2024-10-22 10:30:04', '2024-10-22 10:30:04'),
(9, 2, 'Et minima laudantium aspernatur incidunt.', 'Veritatis praesentium non laudantium nesciunt et laboriosam. Hic vitae placeat ullam fuga rem. Nihil quo nulla est in et assumenda.', 'https://via.placeholder.com/640x480.png/00cc33?text=photo_libaries+eaque', 'Atque iste qui error et tenetur numquam. Maiores ipsum placeat enim. Quo cum sit tenetur explicabo.', '2024-10-22 10:30:04', '2024-10-22 10:30:04'),
(10, 4, 'Voluptatem porro perferendis qui labore quisquam animi.', 'Minus sit a corrupti occaecati illo fugiat. Nobis aperiam neque ad blanditiis. Mollitia et sequi cumque dolores inventore natus mollitia. Corporis maxime itaque debitis tempore voluptatum quos.', 'https://via.placeholder.com/640x480.png/0099bb?text=photo_libaries+molestiae', 'Quia iste quasi laborum non delectus. Ad corporis sit eaque inventore.', '2024-10-22 10:30:04', '2024-10-22 10:30:04'),
(11, 3, 'Error aut aut voluptatibus nihil amet et.', 'Quis maiores voluptatem saepe unde maxime. Quibusdam rerum consequatur distinctio eius. Sit natus omnis tempora qui. Error et dicta et labore repellendus dolorem.', 'https://via.placeholder.com/640x480.png/003388?text=photo_libaries+at', 'Et autem nesciunt sit. Incidunt reiciendis modi sed illo quis. Cupiditate et et qui aut.', '2024-10-22 10:30:04', '2024-10-22 10:30:04'),
(12, 5, 'Error omnis voluptatem dolorem eum neque magnam iste.', 'Animi sequi aliquam tenetur corporis qui. Porro id aut itaque dolorem corporis nisi. Nihil est dolor fugiat ut quae.', 'https://via.placeholder.com/640x480.png/00ee66?text=photo_libaries+hic', 'Deserunt quas odit hic sint at. Autem libero aut aut.', '2024-10-22 10:31:35', '2024-10-22 10:31:35'),
(13, 2, 'Non beatae molestias sequi esse sed.', 'Consequatur sunt deserunt labore incidunt soluta vero est. Et voluptates et et dolores illum et sit veniam. Laudantium et voluptatum tempora dolor quos omnis esse.', 'https://via.placeholder.com/640x480.png/0066aa?text=photo_libaries+sunt', 'Omnis eligendi velit occaecati et. Non voluptas quo nihil. Quas accusantium sit eveniet fugit.', '2024-10-22 10:31:35', '2024-10-22 10:31:35');
>>>>>>> a732303a31819f04be6bd3d74026a9e84e113f87

-- --------------------------------------------------------

--
-- Cấu trúc bảng cho bảng `products`
--

CREATE TABLE `products` (
  `id` bigint(20) UNSIGNED NOT NULL,
  `product_code` varchar(20) NOT NULL,
  `name` varchar(100) NOT NULL,
  `image` text NOT NULL,
  `price` decimal(10,2) NOT NULL,
  `short_description` text DEFAULT NULL,
  `description` text DEFAULT NULL,
  `view` int(11) NOT NULL DEFAULT 0,
  `status` enum('active','deactive') NOT NULL,
  `is_hot` enum('yes','no') NOT NULL,
  `category_id` bigint(20) UNSIGNED DEFAULT NULL,
  `brand_id` bigint(20) UNSIGNED DEFAULT NULL,
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL,
  `deleted_at` timestamp NULL DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Đang đổ dữ liệu cho bảng `products`
--

INSERT INTO `products` (`id`, `product_code`, `name`, `image`, `price`, `short_description`, `description`, `view`, `status`, `is_hot`, `category_id`, `brand_id`, `created_at`, `updated_at`, `deleted_at`) VALUES
<<<<<<< HEAD
(73, 'PRO-001', 'Giày Chạy Bộ Nam Nike Pegasus Easyon - Trắng', 'public/images_products/PRO-001.png', 3890000.00, 'Nhãn hiệu: Nike\r\nSKU: PRO-001', 'GIÀY CHẠY BỘ NAM NIKE PEGASUS EASYON\nGiày chạy bộ Nike Pegasus Easyon mang đến trải nghiệm thoải mái và năng động cho những cuộc chạy hàng ngày. Với đệm phản hồi tốt nhờ công nghệ Air Zoom và foam ReactX, giày giúp tiết kiệm trọng lượng và tối ưu hóa độ thông thoáng với phần lưới cải tiến. Thiết kế lấy cảm hứng từ Bill Bowerman, với logo Swoosh đốm và bản phác thảo chân bên trong, nhắc nhở chúng ta về hành trình đã qua trong khi tiếp tục tiến bước!', 0, 'active', 'yes', 1, 1, NULL, NULL, NULL),
(74, 'PRO-002', 'Giày Chạy Bộ Nam Nike Invincible 3 - Trắng', 'public/images_products/PRO-002.png', 5809000.00, 'Nhãn hiệu: Nike\r\nSKU: PRO-002', 'GIÀY CHẠY BỘ NAM NIKE INVINCIBLE 3\nGiày chạy bộ Nike Invincible 3 với độ đệm tối đa cùng khả năng hỗ trợ hoàn hảo cho từng bước chuyển động mang đến cho bạn sự thoải mái vượt trội chưa từng có. Được thiết kế theo tiêu chuẩn của các vận động viên xuất sắc, lớp bọt ZoomX siêu nhẹ và nhạy bén giúp bạn tự tin bứt phá trên mọi cung đường. Sẵn sàng cho những cuộc đua tiếp theo với cảm giác tràn đầy năng lượng!', 0, 'active', 'yes', 1, 1, NULL, NULL, NULL),
(75, 'PRO-003', 'Giày Chạy Bộ Nữ Nike Flex Experience Run 12 - Trắng', 'public/images_products/PRO-003.png', 1426000.00, 'Nhãn hiệu: Nike \r\nSKU: PRO-003\r\n                ', 'GIÀY CHẠY BỘ NỮ NIKE FLEX EXPERIENCE RUN 12 - TRẮNG\nGiày Chạy Bộ Nữ Nike Flex Experience Run 12 là sự lựa chọn hoàn hảo cho những bạn gái yêu thích cảm giác thoải mái, tự do trong khi chạy bộ. Nếu bạn đang tìm kiếm một đôi giày chạy bộ nhẹ nhàng, linh hoạt, hỗ trợ vừa đủ thì Giày Chạy Bộ Nữ Nike Flex Experience Run 12 chính là lựa chọn lý tưởng.\n\nTHÔNG SỐ\nThiết kế tối giản, gọn nhẹ, ôm vừa vặn theo hình dạng bàn chân\nRãnh linh hoạt trên đế ngoài giúp bàn chân chuyển động tự do hỗ trợ bám đường\nCấu trúc đế giữa có độ cao thấp giảm thiểu trọng lượng tổng thể\nThân giày mềm mại, ôm chân, thoáng khí\nMã sản phẩm: PRO-003', 0, 'active', 'yes', 1, 1, NULL, NULL, NULL),
(76, 'PRO-004', 'Giày Chạy Bộ Nam Nike Pegasus 40 \"Eliud Kipchoge\" - Trắng', 'public/images_products/PRO-004.png', 2644000.00, 'Nhãn hiệu: Nike \r\nSKU: PRO-004', 'GIÀY CHẠY BỘ NAM NIKE AIR ZOOM PEGASUS 40 EK\nGiày Chạy Bộ Nam Nike Air Zoom Pegasus 40 Ek - Đôi giày chạy bộ tuyệt vời cho bạn cảm giác êm ái, linh hoạt và tự tin. Đôi giày này kế thừa những ưu điểm của dòng Pegasus truyền thống, đồng thời tăng cường sự thoải mái cho cổ chân và ngón chân. Bạn có thể chạy bất cứ khi nào, bất cứ đâu với đôi giày này, một người bạn đồng hành đáng tin cậy. Phiên bản này còn là một lời tri ân đến Eliud Kipchoge, người đã phá vỡ giới hạn của con người trong môn chạy bộ. Đôi giày có thiết kế mang phong cách của anh, cùng những lời nhắn nhủ từ Eliud để khích lệ bạn chạy về đích\n\nTHÔNG SỐ\nTrọng lượng: 288g (size 9 cho nam giới) - nhẹ nhàng và thoải mái, giúp bạn giữ năng lượng trong mỗi bước chạy\nĐộ cao đế từ gót đến ngón chân: 10mm - Tạo ra một cảm giác tự nhiên và thoải mái cho bàn chân\nKhông phải là sản phẩm bảo hộ cá nhân (PPE): Được thiết kế cho mục đích chạy bộ và thoải mái, không dành cho việc bảo vệ cá nhân\nMã sản phẩm: PRO-004', 0, 'active', 'yes', 1, 1, NULL, NULL, NULL),
(77, 'PRO-005', 'Giày đá bóng adidas Predator Elite TF Vivid Horizon - Platin Metallic', 'public/images_products/PRO-005.png', 2800000.00, 'Nhãn hiệu: Adidas \r\nSKU: PRO-005', 'Giày đá bóng adidas Predator Elite TF Vivid Horizon - Platin Metallic/Aurora Black/Turbo IF6373 là phiên bản cao cấp dành chuyên cho sân cỏ nhân tạo 5-7 người. \"Platin Metallic/Aurora Black/Carbon\" là sự kết hợp đầy ấn tượng trên phiên bản Predator 24. Sắc vàng ánh kim \"Platinum Metallic\" chủ đạo mang đến vẻ ngoài sang trọng và đẳng cấp cho Predator 24. Adidas đã khéo léo kết hợp cùng sắc đen \"Aurora Black\" và điểm xuyết bằng các chi tiết màu đỏ \"Carbon\" nổi bật, tạo nên tổng thể hài hòa và đầy thu hút.\nMã sản phẩm: PRO-005', 0, 'active', 'yes', 2, 3, NULL, NULL, NULL),
(78, 'PRO-006', 'Giày đá bóng adidas F50 League TF Dark Spark - Core Black', 'public/images_products/PRO-006.png', 1950000.00, 'Nhãn hiệu: Adidas \r\nSKU: PRO-006', 'Giày đá bóng adidas F50 League TF Dark Spark - Core Black/Iron Metal/Gold Metallic IF1337 là phiên bản phổ thông dành chuyên cho sân cỏ nhân tạo 5-7 người. adidas F50 Dark Spark  khoác lên mình gam màu Đen nổi bật, cá tính, cùng với sự kết hợp logo 3 sọc màu bạc giúp đôi giày trở nên mạnh mẽ hơn.\n                Công nghệ của phiên bản Giày đá bóng adidas F50 League TF : \n\n- Upper làm từ sợi tổng hợp Fiberskin siêu mỏng và đàn hồi, mang đến sự thoải mái và cảm giác chạm bóng thật chân nhất cho người chơi. \n\n- Phủ lên trên là công nghệ Sprintgrid được phủ ở những khu vực tiếp xúc bóng sẽ giúp tăng ma sát khi tiếp xúc với bóng, giúp người mang có thể dễ dàng kiểm soát và rê bóng tốt hơn.\n\n- Khung bọc gót TPU giúp bảo vệ gót chân, hạn chế tình trạng nhấc gót khi thi đấu ở cường độ cao. \n\n- Đệm gót được làm bằng vải nhung hạn chế tình trạng phồng gót khi thi đấu.\nMã sản phẩm: PRO-006', 0, 'active', 'yes', 2, 3, NULL, NULL, NULL),
(79, 'PRO-007', 'Giày đá bóng adidas F50 Elite FG Advancement - Footwear White', 'public/images_products/PRO-007.png', 4500000.00, 'Nhãn hiệu: Adidas \r\nSKU: PRO-007', 'Giày đá bóng adidas F50 Elite FG Advancement - Footwear White/Solar Red/Lucid Blue IF8818 là phiên bản cao cấp dành chuyên cho sân cỏ tự nhiên 11 người. adidas F50 Elite FG Advancement  khoác lên mình 3 gam màu \"Trắng/Đỏ cam/Xanh lam\" đầy năng động, cá tính, mang đến cho người chơi sự tự tin và nổi bật trên sân cỏ.\n                Công nghệ của phiên bản Giày đá bóng adidas F50 Elite FG Advancement - Footwear White/Solar Red/Lucid Blue IF8818: \n\n- Lấy cảm hứng từ người tiền nhiệm, Adidas F50 có thân giày làm từ sợi tổng hợp Fibertouch siêu mỏng và nhẹ, mang đến sự thoải mái và cảm giác chạm bóng thật chân nhất cho người chơi. \n\n- Phủ lên trên là công nghệ Sprintweb 3D được phủ ở những khu vực tiếp xúc bóng sẽ giúp tăng ma sát khi tiếp xúc với bóng, hỗ trợ cho những tình huống rê dắt bóng ở tốc độ cao.\n\n- Đặc biệt, trên thế hệ F50 mới này, adidas đã trình làng công nghệ đế ngoài hoàn toàn mới với tên gọi Sprint Frame 360. Đế ngoài này sẽ bao gồm những đinh hình mũi tên ở giữa, và hình bán trụ ở phía ngoài nhằm tạo sự vững chắc cho bàn chân khi bứt tốc, hỗ trợ tốc độ đa khả năng tăng tốc. \n\n- Lười gà rời với công nghệ Compression Fit Tunnel được làm mỏng nhưng chắc chắn tạo nên cảm giác vừa vặn nhất cho bàn chân người mang. \nMã sản phẩm: PRO-007', 0, 'active', 'yes', 2, 3, NULL, NULL, NULL),
(80, 'PRO-008', 'Giày đá bóng adidas Predator League L TF - Footwear White/Silver Metal IE2613', 'public/images_products/PRO-008.png', 1750000.00, 'Nhãn hiệu: Adidas \r\nSKU: PRO-008', 'Giày đá bóng adidas Predator League L TF - Footwear White/Silver Metallà mẫu giày cỏ nhân tạo phân khúc phổ thông dành cho mặt sân cỏ nhân tạo 5 người. Khi chiêm ngưỡng dòng Predator 24, bạn sẽ bị mê hoặc bởi vẻ đẹp thuần khiết, tối giản của nó. Đặc biệt, logo của adidas được thể hiện khéo léo và tinh tế trên mỗi đôi giày, không quá nổi bật nhưng vẫn đủ để thể hiện cá tính của thương hiệu. Sự kết hợp tổng thể hoàn hảo giữa màu trắng tinh khôi và họa tiết tinh xảo tạo nên một diện mạo không thể rời mắt cho bộ ba Predator 24.\n                Về công nghệ của phiên bản adidas Predator League L TF - Footwear White/Silver Metal :\n\nadidas Predator League L TF gây ấn tượng khi sử dụng công nghệ tân tiến HybridFeel với chất liệu sợi dệt nhân tạo để mang lại cảm giác thoải mái và vừa vặn hỗ trợ tối đa trong việc kiểm soát bóng.\n\nThiết kế vân cao su Strikescale mô phỏng các vân nổi Strikeskin, đặc trưng cho mỗi phiên bản của dòng giày Predator qua các năm, giúp tăng độ bám đáng kể cho các cú sút thêm chuẩn xác. \n\nĐế giữa Lightstrike dáng thấp và đế đinh bằng cao su tăng độ bám sân giúp người chơi dễ dàng xoay chuyển cũng như bức tốc.\nMã sản phẩm: PRO-008', 0, 'active', 'yes', 2, 3, NULL, NULL, NULL),
(81, 'PRO-009', 'Giày bóng rổ unisex All Pro NITRO™', 'public/images_products/PRO-009.png', 3999000.00, 'Nhãn hiệu: Puma \r\nSKU: PRO-009', 'Trải nghiệm công nghệ NITRO™ đỉnh cao trên sân bóng với đôi giày bóng rổ All Pro NITRO! Được thiết kế nổi bật với phần thân giày từ chất liệu lưới kỹ thuật cùng phần đế ngoài cao su chống trượt, All Pro NITRO™ không chỉ mang đến sự thoải mái và linh hoạt tối ưu cho mọi pha di chuyển trên sân mà còn hứa hẹn sẽ giúp bạn bứt phá mọi giới hạn.\n \nThương hiệu: Puma\nXuất xứ: Đức\nGiới tính: Unisex\nKiểu dáng: Giày bóng rổ\nMàu sắc: White\nChất liệu: 62% Textile, 38% Synthetic\nLớp lót: 100% Textile\nĐế: 100% Rubber\nThiết kế: \nPhom giày ôm chân với phần cong nhẹ ở gót, dễ dàng di chuyển\nCông nghệ All Pro NITRO™ và đế giữa NITROFOAM™ êm ái, linh hoạt \nĐế ngoài bằng cao su chống trơn trượt, mài mòn cao\nTrang trí dải màu độc đáo dọc theo thân giày \nMàu sắc hiện đại, dễ phối với nhiều trang phục và phụ kiện khác\nMã sản phẩm: PRO-009', 0, 'active', 'yes', 4, 5, NULL, NULL, NULL),
(82, 'PRO-010', 'Giày bóng rổ unisex Court Rider Chaos', 'public/images_products/PRO-010.png', 1199000.00, 'Nhãn hiệu: Puma \r\nSKU: PRO-010', 'Chất liệu: Mesh. Đế: Rubber\nKiểu dáng giày sneaker bóng rổ cổ thấp\nPhần đế cao su ma sát tốt giúp di chuyển dễ dàng\nĐệm EVA nhẹ nhàng và êm ái, hỗ trợ mọi hoạt động\nGam màu hiện đại dễ dàng phối với nhiều trang phục và phụ kiện\nXuất xứ thương hiệu: Đức\nMã sản phẩm: PRO-010', 0, 'active', 'yes', 4, 5, NULL, NULL, NULL),
(83, 'PRO-011', 'Giày bóng rổ nam MB.02 Lo', 'public/images_products/PRO-011.png', 2799000.00, 'Nhãn hiệu: Puma \r\nSKU: PRO-011', 'Phiên bản giày bóng rổ MB.02 Lo không kém phần gây chú ý như phiên bản đầu tiên, vẫn mang đậm phong cách mạnh mẽ và đặc trưng của cầu thủ Melo. Với đế giữa được tích hợp công nghệ NITRO™ giúp bạn bay cao trên sân bóng, trong khi đế ngoài bằng cao su chống trượt giúp bạn thực hiện những pha ném một cách dễ dàng, để bạn có thể tự tin tỏa sáng trên sân.\n \nThương hiệu: Puma\nXuất xứ: Đức\nGiới tính: Nam\nKiểu dáng: Giày bóng rổ\nMàu sắc: White\nChất liệu: Vải lưới\nThiết kế:\nPhom ôm chân, dễ dàng di chuyển\nCông nghệ bọt hiệu suất cao NITRO™\nĐế ngoài cao su giúp cung cấp lực kéo trên mọi bề mặt\nGam màu hiện đại dễ dàng phối với nhiều trang phục và phụ kiện\nMã sản phẩm: PRO-011', 0, 'active', 'yes', 4, 5, NULL, NULL, NULL),
(84, 'PRO-012', 'Giày bóng rổ nam MB.02', 'public/images_products/PRO-012.png', 2899000.00, 'Nhãn hiệu: Puma \r\nSKU: PRO-012', 'MB.02 - đôi giày bóng rổ đình đám trong dòng sản phẩm PUMA Hoops của LaMelo Ball. Được tích hợp công nghệ bọt hiệu suất cao NITRO™, MB.02 là một biểu tượng không thể phủ nhận. Thêm vào đó, cách phối màu đế lốm đốm trên nền đen chính là một điểm nhấn đặc biệt khiến đôi giày trở thành item nổi bật không gì sánh bằng.\n \nThương hiệu: Puma\nXuất xứ: Đức\nGiới tính: Nam\nKiểu dáng: Giày bóng rổ\nMàu sắc: Black\nChất liệu: Vải lưới\nThiết kế:\nPhom ôm chân, dễ dàng di chuyển\nCông nghệ bọt hiệu suất cao NITRO™\nĐế ngoài cao su chống trơn trượt, mài mòn cao\nGam màu hiện đại dễ dàng phối với nhiều trang phục và phụ kiện\n\nLogo: Chi tiết logo LaMelo Ball nổi bật ở gót sau và trên lưỡi giày\nMũi giày tròn\nDây quai: Dây thắt mảnh, có thể điều chỉnh dễ dàng   \nThoáng khí: Có lớp lót thoáng khí  \nThích hợp dùng trong các dịp: Tập luyện thể thao, hoạt động ngoài trời,...\nXu hướng theo mùa: Sử dụng được tất cả các mùa trong năm\nMã sản phẩm: PRO-012', 0, 'active', 'yes', 4, 5, NULL, NULL, NULL),
(85, 'PRO-013', 'Giày Thời Trang Unisex Converse Chuck Taylor All Star', 'public/images_products/PRO-013.png', 1021000.00, 'Nhãn hiệu: Converse \r\nSKU: PRO-013', 'GIÀY THỜI TRANG UNISEX CONVERSE CHUCK TAYLOR ALL STAR\nBắt đầu từ những năm 1917, đôi giày cổ cao Converse Chuck Taylor All Star đã trở thành biểu tượng thời trang của toàn cầu với các chi tiết đặc trưng – thân giày bằng vải canvas, mũi giày hoa văn kim cương và logo Chuck Taylor ở mắt cá chân đã mang lại sự phối hợp hoàn hảo về kiểu dáng cũng như độ bền bỉ của dôi giày này. Giày được tích hợp lớp đế lót OrthoLite mang lại sự êm ái cho bàn chân. Đơn giản nhưng luôn phong cách.\n\nTHÔNG SỐ\nGiày sneaker cổ cao với chất liệu vải canvas cổ điển\nKiểu dáng mang tính biểu tượng\nLogo Chuck Taylor ở mắt cá\nĐế lót OrthoLite mang lại sự thoải mái\nMũi giày với họa tiết kim cương\nMã sản phẩm: PRO-013', 0, 'active', 'yes', 3, 4, NULL, NULL, NULL),
(86, 'PRO-014', 'Giày Thời Trang Unisex Converse Chuck Taylor All Star - Trắng', 'public/images_products/PRO-014.png', 954000.00, 'Nhãn hiệu: Converse \r\nSKU: PRO-014', 'GIÀY THỜI TRANG UNISEX CONVERSE CHUCK TAYLOR ALL STAR\nRa mắt lần đầu năm 1917 với tư cách là một đôi giày bóng rổ, giày Converse All Star ban đầu được bậc thầy bóng rổ Chuck Taylor quảng bá cho sự linh hoạt và lợi ích trên sân bóng. Tuy nhiên qua nhiều thập kỷ, một điều đáng kinh ngạc đã xảy ra: đôi giày thể thao với kiểu dáng mang phong cách vượt thời gian và logo đặc trưng ở mắt cá này đã được các nghệ sĩ, nhạc sĩ và những người nổi tiếng yêu thích và mang biểu diễn tạo nên cơn sốt trên toàn cầu – và chúng vẫn được yêu thích cho đến ngày nay.\n\nTHÔNG SỐ\nChất liệu vải canvas nhẹ, linh hoạt\nĐế cao su lưu hóa mang lại độ bền\nCác khoen thông khí được tích hợp mang lại sự thoải mái tối đa\nMã sản phẩm: PRO-014', 0, 'active', 'yes', 3, 4, NULL, NULL, NULL),
(87, 'PRO-015', 'Giày Thời Trang Unisex Converse Run Star Hike - Trắng', 'public/images_products/PRO-015.png', 1466000.00, 'Nhãn hiệu: Converse \r\nSKU: PRO-015', 'GIÀY THỜI TRANG UNISEX CONVERSE RUN STAR HIKE CANVAS PLATFORM \nMột sự phát triển thiết kế của Chuck Taylor All Star đến từ thương hiệu Converse, đôi giày lấy cảm hứng từ giày đi bộ đường dài, nổi bật với phần đế được thiết kế vô cùng độc đáo. \n\nTHÔNG SỐ\nPhần trên bằng vải \nLưỡi Accordion cho độ ổn định cao hơn\nĐế lót Ortholite tạo sự thoải mái\nĐế giữa EVA kết hợp với đế ngoài có kiểu dáng máy kéo \nMã sản phẩm: PRO-015', 0, 'active', 'yes', 3, 4, NULL, NULL, NULL),
(88, 'PRO-016', 'Giày Thời Trang Unisex Converse Chuck Taylor All Star Mono Canvas - Đen', 'public/images_products/PRO-016.png', 1030000.00, 'Nhãn hiệu: Converse\r\nSKU: PRO-016', 'Tính năng nổi bật Giày Converse Chuck Taylor All Star\nSử dụng chất liệu vải canvas:\nPhần thân giày được sử dụng vải canvas với độ bền cao và có khả năng chống nước tốt nên không phải lo vấn đề về màu sắc sẽ mau phai, dễ dàng vệ sinh.\nÊm ái khi mang:\nLớp đệm Cloudfoam được đặt ở phần đế giày giúp đôi chân bạn cảm nhận chân thật sự êm ái tốt nhất khi sử dụng.\nĐế cao su:\nChống trơn trượt, có độ bám cao khi tie\nMã sản phẩm: PRO-016', 0, 'active', 'yes', 3, 4, NULL, NULL, NULL),
(89, 'PRO-017', 'Giày Thời Trang Unisex Converse Chuck 70 Mule Recycled Canvas', 'public/images_products/PRO-017.png', 1327000.00, 'Nhãn hiệu: Converse \r\nSKU: PRO-017', 'GIÀY THỜI TRANG UNISEX CONVERSE CHUCK 70 MULE RECYCLED CANVAS\nMột thiết kế hoàn toàn mới đã biến đôi Chuck 70 truyền thống thành một đôi giày mule cá tính và phong cách. Các chi tiết đường may và kiểu dáng cách điệu mang lại vẻ ngoài bắt mắt với đế giữa bóng loáng, đệm lót OrthoLite. Đặc biệt hơn, phần upper của sản phẩm được làm từ chất liệu vải tái chế thân thiện với môi trường.\n\nTHÔNG SỐ\nKiểu dáng giày slip on với 100% vải PET tái chế\nCác đường may cong, kín tạo kiểu cho thân giày\nCác chi tiết của Chuck 70 được cách điệu\nKiểu dáng cổ điển\nĐệm lót OrthoLite mang lại sự thoải mái\nMã sản phẩm: PRO-017', 0, 'active', 'yes', 3, 4, NULL, NULL, NULL),
(90, 'PRO-018', 'Giày Chạy Bộ Nữ New Balance Fresh Foam X 860V12 - Đen', 'public/images_products/PRO-018.png', 1315000.00, 'Nhãn hiệu: Neu Balance \r\nSKU: PRO-018', 'GIÀY CHẠY BỘ NỮ NEW BALANCE FRESH FOAM X 860V12\nGiày chạy bộ nam 860v12 được thiết kế để hỗ trợ bền bỉ và thoải mái. Đế giữa của Fresh Foam cung cấp lớp đệm siêu mềm, kết hợp với các công nghệ vượt trội khác tạo nên một vẻ ngoài đầy thời trang, gọn nhẹ và hỗ trợ bạn tối đa trên mỗi chặng đường.\n\nTHÔNG SỐ \nĐệm đế giữa Fresh Foam được thiết kế mang lại một chuyến đi siêu êm ái và nhẹ nhàng\nPhần trên được thiết kế lưới kết hợp chi tiết thêu ở một số vị trí \nĐệm gót chân đúc ở đế ngoài giúp kiểm soát chuyển động của gót chân \nĐế ngoài phần bàn chân trước bằng cao su thổi \nChi tiết phản quang \nMã sản phẩm: PRO-018', 0, 'active', 'yes', 1, 6, NULL, NULL, NULL),
(91, 'PRO-019', 'Giày Chạy Bộ Nữ New Balance Fresh Foam X 880V13 - Trắng', 'public/images_products/PRO-019.png', 2055000.00, 'Nhãn hiệu: Neu Balance \r\nSKU: PRO-019', 'GIÀY THỂ THAO NỮ NEW BALANCE FRESH FOAM X 880V13 / W880V13\nChuẩn bị trải nghiệm chạy độc đáo với Giày Thể Thao Nữ New Balance Fresh Foam X 880V13 / W880V13. Đôi giày này kết hợp sự thoải mái vượt trội từ đế giữa Fresh Foam X và độ bền cao su NDurance, giúp bạn luôn tự tin và thoải mái trong mọi bước chạy. Với thiết kế hiện đại và thanh lịch, đây chắc chắn là đôi giày hoàn hảo cho cả mục đích hàng ngày và chạy bộ.\n\nTHÔNG SỐ\nĐế giữa Fresh Foam X với khoảng 3% thành phần sinh học mang đến trải nghiệm đệm tốt nhất từ Fresh Foam cho sự thoải mái không giới hạn\nUpper được thiết kế bằng lưới kỹ thuật số mang đến cảm giác hiện đại, tối ưu hóa sự vừa vặn và thoải mái.\nCông nghệ đế ngoài cao su NDurance mang đến độ bền vượt trội ở các khu vực chịu áp lực cao để kéo dài tuổi thọ của đôi giày.\nKhoảng cách đế giữa 10mm (xấp xỉ)\nTrọng lượng 238 gram (8.4 oz)\nMã sản phẩm: PRO-019', 0, 'active', 'yes', 1, 6, NULL, NULL, NULL),
(92, 'PRO-020', 'Giày Chạy Bộ Nam New Balance Fresh Foam Roav V2 - Đen', 'public/images_products/PRO-020.png', 737000.00, 'Nhãn hiệu: Neu Balance \r\nSKU: PRO-020', 'GIÀY CHẠY BỘ NAM NEW BALANCE FRESH FOAM ROAV V2\n\nCho dù bạn đang tập gym hay dạo phố, hãy nâng phong cách thể thao của bạn lên một tầm cao mới với giày sneaker nữ Fresh Foam Roav v2. Màu sắc năng động sẽ tạo sự mạnh mẽ cho bước đi của bạn, với chất liệu tổng hợp và lưới thoáng khí giúp bạn thoải mái suốt cả ngày dài. Đệm giữa Fresh Foam và đế ngoài bằng cao su mềm mại giúp bạn đi được quãng đường xa.\n\nTHÔNG SỐ \n\nĐệm đế giữa Ground Contact Fresh Foam với vỏ đế ngoài bằng cao su mang đến một chuyến đi siêu đệm, nhẹ trong khi cung cấp khả năng chống mài mòn khi cần thiết\nPhần trên (upper) đan sành điệu với các chi tiết bằng da\nGối hỗ trợ gót chân để mang cả ngày\nChênh lệch: 8 mm\nMã sản phẩm: PRO-020', 0, 'active', 'yes', 1, 6, NULL, NULL, NULL);
=======
(1, 'Ut quia.', 'Pariatur a aut.', '', 6660123.00, 'Asperiores soluta et inventore fugiat est omnis maiores aliquid itaque qui saepe sed non.', 'Earum aut quae eos repudiandae. Tempora eos exercitationem ipsum ut eos. Nostrum quasi accusamus repellendus at. Quia et culpa aut tempore aliquid.', 0, 'active', 'yes', 3, 6, '2024-10-22 09:40:04', '2024-10-22 09:40:04', NULL),
(2, 'Illo aut.', 'Temporibus aut debitis id ex.', '', 4998687.00, 'Rem accusamus saepe sunt qui est vitae quas eum.', 'Est iste ipsam reprehenderit labore id et eaque. Iusto amet consequuntur repellendus. Et omnis corrupti ut hic deleniti odit voluptas odio. Qui dolor ut libero quia odit excepturi laborum. Voluptates voluptatem explicabo quod voluptates perferendis architecto.', 0, 'active', 'yes', 5, 1, '2024-10-22 09:40:04', '2024-10-22 09:40:04', NULL),
(3, 'Sint qui.', 'Ut aut et qui.', '', 8675057.00, 'Explicabo eos nisi alias odit omnis illum dolor explicabo.', 'Voluptatem dignissimos commodi aut provident fuga cupiditate. Quia quos aliquam voluptatem voluptates quis omnis. Voluptatem temporibus impedit laboriosam modi animi possimus.', 0, 'active', 'no', 3, 1, '2024-10-22 09:40:04', '2024-10-22 09:40:04', NULL),
(4, 'Omnis non.', 'Et repellendus qui beatae.', '', 699161.00, 'Incidunt in explicabo qui sit inventore nesciunt repudiandae qui.', 'Tempore optio consequuntur est doloremque. Mollitia repellat nostrum est. Non quo tempora vel temporibus deleniti.', 0, 'active', 'yes', 5, 6, '2024-10-22 09:40:04', '2024-10-22 09:40:04', NULL),
(5, 'Vitae.', 'Sunt eaque doloribus.', '', 2102720.00, 'Aut impedit eos earum amet et dolorum.', 'Quo sunt et esse et. Nemo harum nobis vel ea mollitia fuga. Qui quaerat ipsum dolor reprehenderit aut aut. Autem aut dolore ea.', 0, 'active', 'no', 4, 5, '2024-10-22 09:40:04', '2024-10-22 09:40:04', NULL),
(6, 'Dolor.', 'Natus occaecati nulla et dolores.', '', 370978.00, 'Recusandae sit labore praesentium neque odio id.', 'Voluptatum officiis vel iusto repellendus omnis quaerat quo. Ab voluptatem earum eligendi alias beatae aut eos. Ipsa ut architecto rerum aliquid cumque ut est.', 0, 'active', 'no', 4, 2, '2024-10-22 09:40:04', '2024-10-22 09:40:04', NULL),
(7, 'Tenetur.', 'Nostrum eos repellendus pariatur.', '', 1902442.00, 'Vitae delectus mollitia accusamus omnis et non quisquam libero ut id rerum.', 'Doloribus dicta velit deserunt qui non culpa commodi debitis. Eaque voluptas optio aperiam est quasi. Alias cupiditate voluptates sit rem est deleniti est.', 0, 'active', 'yes', 4, 5, '2024-10-22 09:40:04', '2024-10-22 09:40:04', NULL),
(8, 'Qui.', 'Amet doloremque.', '', 9403703.00, 'Qui fugit natus voluptas ut dolor enim rem adipisci non quia tempora delectus consequatur.', 'Et dolores iure magni. Sit amet quo omnis reprehenderit neque laudantium. Neque ea ut velit et aperiam.', 0, 'active', 'yes', 4, 3, '2024-10-22 09:40:04', '2024-10-22 09:40:04', NULL),
(9, 'Cumque.', 'Ut aut et error veritatis.', '', 6193423.00, 'Maxime molestiae assumenda sunt officiis et in rerum doloribus qui reiciendis vitae voluptatum.', 'Et ad adipisci rerum consequatur aut doloremque rerum id. Assumenda nihil pariatur placeat numquam laborum quia nisi qui. Rerum quo delectus qui perferendis fugit commodi delectus dolores. Doloremque mollitia est eligendi dolor ut.', 0, 'active', 'yes', 3, 1, '2024-10-22 09:40:04', '2024-10-22 09:40:04', NULL),
(10, 'Aut.', 'Commodi numquam sint consectetur.', '', 8340342.00, 'Totam id ut distinctio voluptatum quas nisi quo illum aut.', 'Quisquam et et quasi sint ut consequatur. Quam est dolorum consequatur reprehenderit et distinctio quisquam velit. Quam maiores porro nesciunt in fugiat voluptatum. Perferendis aliquam nisi qui vitae autem autem. Eaque hic pariatur natus est error nobis.', 0, 'active', 'yes', 3, 5, '2024-10-22 09:40:04', '2024-10-22 09:40:04', NULL);
>>>>>>> a732303a31819f04be6bd3d74026a9e84e113f87

-- --------------------------------------------------------

--
-- Cấu trúc bảng cho bảng `reviews`
--

CREATE TABLE `reviews` (
  `id` bigint(20) UNSIGNED NOT NULL,
  `star` enum('1','2','3','4','5') NOT NULL,
  `content` text DEFAULT NULL,
  `user_id` bigint(20) UNSIGNED DEFAULT NULL,
  `product_id` bigint(20) UNSIGNED DEFAULT NULL,
  `created_at` timestamp NULL DEFAULT NULL,
<<<<<<< HEAD
  `updated_at` timestamp NULL DEFAULT NULL,
  `deleted_at` timestamp NULL DEFAULT NULL
=======
  `updated_at` timestamp NULL DEFAULT NULL
>>>>>>> a732303a31819f04be6bd3d74026a9e84e113f87
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Đang đổ dữ liệu cho bảng `reviews`
--

<<<<<<< HEAD
INSERT INTO `reviews` (`id`, `star`, `content`, `user_id`, `product_id`, `created_at`, `updated_at`, `deleted_at`) VALUES
(3, '1', 'Illum sit inventore magni veniam repudiandae ut aspernatur ex. Tempore distinctio in quis ipsam.', 4, NULL, '2024-10-22 10:38:47', '2024-10-22 10:38:47', NULL),
(4, '5', 'Eius nobis quos enim dolor qui. Alias officiis laboriosam nulla delectus laudantium eos. Repellendus et qui neque aspernatur facilis voluptatem sed. Sit ab excepturi tenetur corrupti omnis sed.', 4, NULL, '2024-10-22 10:38:47', '2024-10-22 10:38:47', NULL),
(5, '3', 'Maxime ipsum ratione atque enim consequatur ea voluptatum. Est et eligendi soluta ea. Eos numquam et totam. Eligendi earum quam ab excepturi ex.', 3, NULL, '2024-10-22 10:38:47', '2024-10-22 10:38:47', NULL),
(6, '5', 'Rerum itaque veritatis eius. Delectus officia est velit sunt. Saepe voluptatem ab sunt eveniet commodi ut. Quibusdam velit quos eum facilis rerum.', NULL, NULL, '2024-10-22 10:38:47', '2024-10-22 10:38:47', NULL),
(7, '5', 'Et rerum nihil delectus sed. Cumque et aut eligendi sint dolorem laborum. Aut rem repudiandae eos animi quo commodi laborum. Pariatur aspernatur minima occaecati nihil et.', 4, NULL, '2024-10-22 10:38:47', '2024-10-27 00:48:32', NULL);
=======
INSERT INTO `reviews` (`id`, `star`, `content`, `user_id`, `product_id`, `created_at`, `updated_at`) VALUES
(3, '1', 'Illum sit inventore magni veniam repudiandae ut aspernatur ex. Tempore distinctio in quis ipsam.', 4, 2, '2024-10-22 10:38:47', '2024-10-22 10:38:47'),
(4, '5', 'Eius nobis quos enim dolor qui. Alias officiis laboriosam nulla delectus laudantium eos. Repellendus et qui neque aspernatur facilis voluptatem sed. Sit ab excepturi tenetur corrupti omnis sed.', 4, 7, '2024-10-22 10:38:47', '2024-10-22 10:38:47'),
(5, '3', 'Maxime ipsum ratione atque enim consequatur ea voluptatum. Est et eligendi soluta ea. Eos numquam et totam. Eligendi earum quam ab excepturi ex.', 3, 5, '2024-10-22 10:38:47', '2024-10-22 10:38:47'),
(6, '5', 'Rerum itaque veritatis eius. Delectus officia est velit sunt. Saepe voluptatem ab sunt eveniet commodi ut. Quibusdam velit quos eum facilis rerum.', 1, 3, '2024-10-22 10:38:47', '2024-10-22 10:38:47'),
(7, '5', 'Et rerum nihil delectus sed. Cumque et aut eligendi sint dolorem laborum. Aut rem repudiandae eos animi quo commodi laborum. Pariatur aspernatur minima occaecati nihil et.', 4, 7, '2024-10-22 10:38:47', '2024-10-22 10:38:47');

-- --------------------------------------------------------

--
-- Cấu trúc bảng cho bảng `roles`
--

CREATE TABLE `roles` (
  `id` bigint(20) UNSIGNED NOT NULL,
  `name` varchar(20) NOT NULL,
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Đang đổ dữ liệu cho bảng `roles`
--

INSERT INTO `roles` (`id`, `name`, `created_at`, `updated_at`) VALUES
(1, 'Admin', NULL, NULL),
(2, 'Employee', NULL, NULL),
(3, 'User', NULL, NULL);

-- --------------------------------------------------------

--
-- Cấu trúc bảng cho bảng `sizes`
--

CREATE TABLE `sizes` (
  `id` bigint(20) UNSIGNED NOT NULL,
  `name` varchar(100) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Đang đổ dữ liệu cho bảng `sizes`
--

INSERT INTO `sizes` (`id`, `name`) VALUES
(1, '36'),
(2, '37'),
(3, '38'),
(4, '39'),
(5, '40'),
(6, '41'),
(7, '42'),
(8, '43'),
(9, '44'),
(10, '45');

-- --------------------------------------------------------

--
-- Cấu trúc bảng cho bảng `slides`
--

CREATE TABLE `slides` (
  `id` bigint(20) UNSIGNED NOT NULL,
  `name` varchar(100) NOT NULL,
  `arrow` enum('on','off') NOT NULL,
  `dots` enum('on','off') NOT NULL,
  `auto_play` enum('on','off') NOT NULL,
  `speed` int(11) NOT NULL DEFAULT 3000,
  `fade` enum('on','off') NOT NULL,
  `active` enum('on','off') NOT NULL,
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Đang đổ dữ liệu cho bảng `slides`
--

INSERT INTO `slides` (`id`, `name`, `arrow`, `dots`, `auto_play`, `speed`, `fade`, `active`, `created_at`, `updated_at`) VALUES
(1, 'Minima itaque reprehenderit hic animi rem. Voluptatem nisi a quo porro debitis.', 'off', 'off', 'off', 3000, 'on', 'on', '2024-10-22 10:18:51', '2024-10-22 10:18:51'),
(2, 'Ex nihil et veritatis et. Eius aut eius rem commodi ad veniam molestias.', 'on', 'on', 'on', 3000, 'off', 'on', '2024-10-22 10:18:51', '2024-10-22 10:18:51'),
(3, 'Libero rerum sed dolorem quia nobis non. Pariatur consequatur eum eos commodi.', 'off', 'off', 'off', 3000, 'off', 'off', '2024-10-22 10:18:51', '2024-10-22 10:18:51'),
(4, 'Tempore ut quia ea quis. Quas et et est quia dicta voluptatem aut. Iusto vel nobis sint.', 'off', 'on', 'off', 3000, 'off', 'on', '2024-10-22 10:18:51', '2024-10-22 10:18:51'),
(5, 'Magnam et qui occaecati. Accusamus autem dolores et ullam esse vero. A ipsa qui omnis eos.', 'on', 'on', 'on', 3000, 'off', 'off', '2024-10-22 10:18:51', '2024-10-22 10:18:51'),
(6, 'Modi dolor nobis quia dicta incidunt possimus dicta reiciendis. In illo eum quis molestiae.', 'on', 'off', 'on', 3000, 'on', 'on', '2024-10-22 10:38:47', '2024-10-22 10:38:47'),
(7, 'Dolor sunt dolores ut porro. Maiores vitae quia magnam consequatur dolorum debitis ipsam harum.', 'on', 'on', 'on', 3000, 'on', 'on', '2024-10-22 10:38:47', '2024-10-22 10:38:47'),
(8, 'Hic quis alias qui itaque quod quia autem repellat. Iste eaque repellat labore nisi laboriosam.', 'off', 'off', 'on', 3000, 'on', 'off', '2024-10-22 10:38:47', '2024-10-22 10:38:47'),
(9, 'Voluptates ut excepturi atque consequatur. Dignissimos explicabo perferendis ut id ea soluta.', 'off', 'on', 'off', 3000, 'off', 'on', '2024-10-22 10:38:47', '2024-10-22 10:38:47'),
(10, 'Soluta delectus ut dolores aperiam. A iure mollitia sed id fuga labore.', 'on', 'off', 'on', 3000, 'off', 'off', '2024-10-22 10:38:47', '2024-10-22 10:38:47');

-- --------------------------------------------------------

--
-- Cấu trúc bảng cho bảng `suppliers`
--

CREATE TABLE `suppliers` (
  `id` bigint(20) UNSIGNED NOT NULL,
  `name` varchar(255) NOT NULL,
  `image` varchar(255) NOT NULL,
  `email` varchar(50) NOT NULL,
  `phone` varchar(20) NOT NULL,
  `address` varchar(255) NOT NULL,
  `description` varchar(255) NOT NULL,
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Đang đổ dữ liệu cho bảng `suppliers`
--

INSERT INTO `suppliers` (`id`, `name`, `image`, `email`, `phone`, `address`, `description`, `created_at`, `updated_at`) VALUES
(1, 'Bartell, Prosacco and Anderson', '', 'alba.lemke@example.org', '(210) 232-7233', '35317 Kane Wall\nWest Luisaport, HI 45044-2580', 'Vitae totam vel reprehenderit distinctio eum sed. In est omnis consequatur qui reprehenderit sed soluta. Aspernatur asperiores cupiditate illo sint aut nam qui.', '2024-10-22 10:49:01', '2024-10-22 10:49:01'),
(2, 'Auer-Abbott', '', 'judson.johnson@example.com', '+13143182847', '85155 Dicki Common\nEast Barney, FL 45173', 'Exercitationem qui quasi tenetur et. Voluptatem corrupti eum repudiandae nihil inventore dolorum optio. Itaque rem itaque maxime necessitatibus. Provident laudantium et assumenda.', '2024-10-22 10:49:01', '2024-10-22 10:49:01'),
(3, 'Konopelski, Frami and Witting', '', 'pjones@example.org', '+16789476973', '309 Jacobson Cove Apt. 144\nBernhardside, VT 10728-4200', 'Non in ducimus nobis natus soluta eum doloribus. Nesciunt corrupti facere consequatur asperiores voluptas. Qui eaque sed omnis qui. Cupiditate enim eos id impedit quo vel in.', '2024-10-22 10:49:01', '2024-10-22 10:49:01'),
(4, 'Kunze Group', '', 'verla.wolf@example.com', '1-256-962-0782', '60149 Effertz Junction\nPort Kieran, ND 54179', 'Non et suscipit veritatis distinctio. Veniam enim at itaque sit et.', '2024-10-22 10:49:01', '2024-10-22 10:49:01'),
(5, 'Hermann-Boehm', '', 'alisha82@example.org', '+1.870.838.8101', '187 Boyle Corners\nKylietown, OH 40049-8595', 'Cumque sequi sed similique architecto. Nam dolorem nulla recusandae voluptas libero magnam. Doloremque ea aperiam tempore ratione harum suscipit.', '2024-10-22 10:49:22', '2024-10-22 10:49:22'),
(6, 'Bednar-Schmidt', '', 'walker60@example.org', '480.375.1125', '43203 Ortiz Manor Suite 421\nNorth Dallaschester, CA 62821', 'Illum ducimus ut nam rerum dolorum. Quisquam perspiciatis odit quos voluptas qui possimus.', '2024-10-22 10:49:22', '2024-10-22 10:49:22'),
(7, 'Stoltenberg, Sipes and Kling', '', 'florence37@example.net', '+1-308-843-8906', '21357 Edwina Walk Apt. 084\nNorth Eunaport, ID 22050', 'Temporibus cum cum iure doloribus. Recusandae atque architecto quia maiores natus.', '2024-10-22 10:49:22', '2024-10-22 10:49:22'),
(8, 'Thompson Ltd', '', 'cebert@example.com', '1-218-801-2200', '5668 Clovis Knolls\nAngelinamouth, OR 65610-2970', 'Id aut quia sed et explicabo dolore. Rem voluptatem ea nisi quas qui.', '2024-10-22 10:49:22', '2024-10-22 10:49:22'),
(9, 'Ullrich-Romaguera', '', 'ppfannerstill@example.org', '458-822-8841', '7850 Wellington Cliffs Suite 091\nLake Westleybury, NY 91139-6042', 'Hic quia iure blanditiis. Omnis expedita adipisci sit cupiditate rerum.', '2024-10-22 10:49:22', '2024-10-22 10:49:22'),
(10, 'Hamill, Ebert and Rice', '', 'qdaugherty@example.com', '878.960.4751', '9650 Stehr Fields\nWolfffurt, WA 20275-2235', 'Molestiae praesentium nihil amet et iure. Autem assumenda reprehenderit iusto fugit vel corrupti. Aut suscipit eos minus neque voluptas.', '2024-10-22 10:49:22', '2024-10-22 10:49:22'),
(11, 'Quigley, Kassulke and Simonis', '', 'marta36@example.net', '+1-304-688-6453', '7910 Kaylin Ferry\nFeeneybury, IN 42369-1906', 'Delectus veritatis delectus maiores eos et ea quod. Laborum vel qui numquam. Ab qui praesentium vel eum voluptatum sapiente. Sunt explicabo et minus voluptates.', '2024-10-22 10:49:22', '2024-10-22 10:49:22'),
(12, 'Maggio Ltd', '', 'josiah57@example.net', '1-720-664-6382', '79781 Junior Glen Apt. 151\nKevinstad, WA 05664-7661', 'Id magnam mollitia esse ut ut dolores. Est magni iure deserunt soluta laboriosam. Molestias officia incidunt voluptatem.', '2024-10-22 10:49:22', '2024-10-22 10:49:22'),
(13, 'Powlowski Ltd', '', 'zwitting@example.org', '+1.341.207.7765', '6940 Arnoldo Keys\nSouth Arthur, PA 62266', 'Ut deserunt minus eum eveniet. Et pariatur rem expedita omnis quidem. Voluptatem aut sunt aut voluptates odio. Atque voluptas nemo deleniti.', '2024-10-22 10:49:22', '2024-10-22 10:49:22'),
(14, 'Koepp-Friesen', '', 'ned.mann@example.net', '1-407-220-9803', '3404 Leuschke Harbor\nEast Hector, LA 52631', 'Ut culpa id eaque in. Fuga numquam suscipit qui.', '2024-10-22 10:49:22', '2024-10-22 10:49:22');
>>>>>>> a732303a31819f04be6bd3d74026a9e84e113f87

-- --------------------------------------------------------

--
-- Cấu trúc bảng cho bảng `users`
--

CREATE TABLE `users` (
  `id` bigint(20) UNSIGNED NOT NULL,
  `user_code` varchar(20) NOT NULL,
  `name` varchar(100) NOT NULL,
  `email` varchar(100) NOT NULL,
  `email_verified_at` timestamp NULL DEFAULT NULL,
  `phone` varchar(20) DEFAULT NULL,
  `image` text DEFAULT NULL,
  `address` varchar(255) DEFAULT NULL,
  `password` varchar(255) NOT NULL,
  `status` enum('active','deactive') NOT NULL DEFAULT 'active',
<<<<<<< HEAD
  `role` enum('admin','employee','user') NOT NULL,
=======
  `role_id` enum('1','2','3') NOT NULL DEFAULT '3',
>>>>>>> a732303a31819f04be6bd3d74026a9e84e113f87
  `remember_token` varchar(100) DEFAULT NULL,
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL,
  `deleted_at` timestamp NULL DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Đang đổ dữ liệu cho bảng `users`
--

<<<<<<< HEAD
INSERT INTO `users` (`id`, `user_code`, `name`, `email`, `email_verified_at`, `phone`, `image`, `address`, `password`, `status`, `role`, `remember_token`, `created_at`, `updated_at`, `deleted_at`) VALUES
(13, 'USER-BMC964', 'admin', 'admin@gmail.com', NULL, '0123456789', '', 'Hà Nội', '$2y$10$ANHRejTZCPfVzeWVcdrki.N2g8iYAaZp.RJ4TDdHqClAFC1WvMjOC', 'active', 'admin', NULL, '2024-10-26 09:49:37', '2024-10-26 09:49:37', NULL),
(14, 'USER-YLM795', 'hihi', 'haha@gmail.com', NULL, '01222222222', '', 'HN', '$2y$10$1WmRQtxF3ADL1xYaW6KXd.79OUwjgowpvyNyKQH8xu6FfSfPN6OV2', 'active', 'admin', NULL, '2024-10-28 02:23:01', '2024-10-28 02:30:11', NULL),
(16, 'USER-QLR565', 'hihi', 'hahha@gmail.com', NULL, '01222222222', '', 'HN', '$2y$10$NLv7WxXQKyxaQLuIO8u0g.NW6CxoP..FFoZcWh.J9d/rcH73OGHdO', 'active', 'employee', NULL, '2024-10-28 02:32:19', '2024-10-28 02:36:06', NULL),
(25, 'USER-4LC203', 'phantunwscsw', 'paoue@gmail.com', NULL, '02222222222', 'images/avatar_users/USER-4LC203_phantunwscsw.png', 'hn', '$2y$10$73X3iv3P6ZdORFveATFfWeQj4LEf9JZ91nmDk8Qb2StSGZ3/w5MF2', 'active', 'user', NULL, '2024-10-30 09:12:28', '2024-10-30 09:12:28', NULL),
(27, 'USER-JB2402', 'phantunwscsw', 'paodue@gmail.com', NULL, '02222222222', 'images/avatar_users/USER-JB2402_phantunwscsw.png', 'hn', '$2y$10$EuYZ0TfLVHTDOxpnr7m/eunkhwcvIOB/hcrtG1tBbxs8rSsNzZYlK', 'active', 'user', NULL, '2024-10-30 23:12:00', '2024-10-30 23:12:00', NULL),
(28, 'USER-V0C606', 'phantunwscsw', 'p@gmail.com', NULL, '02222222222', 'images/avatar_users/USER-V0C606_phantunwscsw.png', 'hn', '$2y$10$D9ZGyWFfM1r7j09zdfM8UuV1Jml5TX8FUk9rv3Jv7UhcbFLwXBlI6', 'active', 'user', NULL, '2024-10-30 23:13:49', '2024-10-30 23:13:49', NULL),
(29, 'USER-CIQ826', 'phantunwscsw', 'p@gmail.coms', NULL, '02222222222', 'images/avatar_users/USER-CIQ826_phantunwscsw.png', 'hn', '$2y$10$Fcxv/aDyXpw.LPi5U8P17.G1.pXFxQgnO6X8J14avS5rqtY8BatTC', 'active', 'user', NULL, '2024-10-30 23:14:19', '2024-10-30 23:14:19', NULL),
(30, 'USER-4VP250', 'rrrr', 'pa@gmail.coms', NULL, '02222222222', 'images/avatar_users/USER-4VP250_phantunwscsw_1730355302.png', 'hn', '$2y$10$AS/C40WXHdH9psgmIggFpO1re86kZ5GPOos1sZhT4gZ7dBigP3Sxm', 'active', 'user', NULL, '2024-10-30 23:15:02', '2024-10-30 23:34:31', NULL),
(31, 'USER-GLT411', 'abc', 'acc@gmail.coms', NULL, '00000000000', 'images/avatar_users/USER-GLT411_abc_1730357691.png', 'hnkh', '$2y$10$Yi8sqViZIlGceA1OHvK70eivNtxQ4kFfPcfrRvBnIVFtdbN5Jma46', 'active', 'user', NULL, '2024-10-30 23:46:58', '2024-10-30 23:54:51', NULL),
(32, 'USER-HZV998', 'abc', 'acsc@gmail.coms', NULL, '00000000000', 'images/JtX1HVbPhCiZL6t3B5FjpDQ3b70kSnvdvENJ23EK.png', 'hnkh', '$2y$10$4rFLRKT5ysFtU54yFp/LseUDZF/tWh/659cMFRd8o4UmStp0lySo.', 'active', 'user', NULL, '2024-10-31 01:33:12', '2024-10-31 01:33:12', NULL),
(34, 'USER-Z7P418', 'abc', 'acssc@gmail.coms', NULL, '00000000000', 'images/avatar_users/USER-Z7P418_abc_1730368866.png', 'hnkh', '$2y$10$.5MIfy7dGv7EuDk40SgH6usaqGZisAJ7pgAL4ZQ7CbH3I94dYxJr2', 'active', 'user', NULL, '2024-10-31 01:54:43', '2024-10-31 03:01:07', NULL),
(36, 'USER-P11723', 'abc', 'acsspc@gmail.coms', NULL, '00000000000', NULL, 'hnkh', '$2y$10$36pUeqUBFYBsI84OSAtT6u2LgX7DwgxNRPFVjbAKvMTl4wPyoozqC', 'active', 'user', NULL, '2024-11-01 08:47:43', '2024-11-01 09:24:17', NULL);
=======
INSERT INTO `users` (`id`, `user_code`, `name`, `email`, `email_verified_at`, `phone`, `image`, `address`, `password`, `status`, `role_id`, `remember_token`, `created_at`, `updated_at`, `deleted_at`) VALUES
(1, 'Ut repellendus.', 'Mr. Zackary Walter', 'hill.eleanore@example.com', NULL, '928-755-7897', '', '20937 Bahringer Gardens\nNew Ardith, UT 62767-2560', '$2y$10$TMg0pTH1zPUo0ALHWw2D9e4VZ2DYcYSzhz.5W3BwfTTcCyRL4zUs6', 'active', '3', 'uvKJVAlibs', '2024-10-22 09:36:12', '2024-10-22 09:36:12', NULL),
(2, 'Ea ut illum et.', 'Urban Upton', 'gmosciski@example.org', NULL, '1-803-514-3171', '', '4069 Lesch Stream\nWest Flavieville, AZ 60631-6231', '$2y$10$zI8sbDOuGyYYQ0mH649Ff.z82CoPD1K/Tico9R9saBF4utE/DrrDi', 'active', '2', 'PN7YU0NR5o', '2024-10-22 09:36:12', '2024-10-22 09:36:12', NULL),
(3, 'Velit similique.', 'Prof. Gerda Reilly Jr.', 'tate69@example.net', NULL, '872-974-4177', '', '2973 Schmitt Prairie Apt. 156\nLake Shayne, AZ 59141', '$2y$10$7BdeQyiCHC0eBrjuOZ8yDOtyu1YVLmujwrohvop0OiKdvbpOshOYK', 'active', '3', 'OPV6RJf0EW', '2024-10-22 09:36:12', '2024-10-22 09:36:12', NULL),
(4, 'Consequatur porro.', 'Anahi Cormier', 'effie40@example.com', NULL, '+1.878.784.4062', '', '468 Randy Mall\nErnieview, WY 27363', '$2y$10$rzj35KZcVH6711EfppJhmeAVRO2JzCyHWXZdBgQxJckQjyPWQM5oK', 'active', '1', '3XlV3GhgJw', '2024-10-22 09:36:12', '2024-10-22 09:36:12', NULL),
(5, 'Optio est.', 'Alexzander Prohaska III', 'zula.feil@example.net', NULL, '+1 (308) 614-9199', '', '1568 Kohler Mountains\nPort Patrick, WV 97282-4378', '$2y$10$SSRAhX7YEw/pilw0RySTTuasB9ZO13Ugy4jipJawSQbA7j1bGToai', 'active', '1', 'ggWykt9bQu', '2024-10-22 09:36:12', '2024-10-22 09:36:12', NULL);
>>>>>>> a732303a31819f04be6bd3d74026a9e84e113f87

-- --------------------------------------------------------

--
-- Cấu trúc bảng cho bảng `variant_products`
--

CREATE TABLE `variant_products` (
  `id` bigint(20) UNSIGNED NOT NULL,
  `image` text NOT NULL,
<<<<<<< HEAD
  `sale_price` decimal(10,2) NOT NULL,
  `quantity` int(11) NOT NULL,
  `stock` int(11) NOT NULL,
  `color` enum('đen','trắng') NOT NULL,
  `sizes` enum('36','37','38','39','40','41','42','43','44','45') NOT NULL,
  `product_id` bigint(20) UNSIGNED DEFAULT NULL,
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL,
=======
  `import_price` decimal(10,2) NOT NULL,
  `listed_price` decimal(10,2) NOT NULL,
  `sale_price` decimal(10,2) NOT NULL,
  `quantity` int(11) NOT NULL,
  `stock` int(11) NOT NULL,
  `color_id` bigint(20) UNSIGNED DEFAULT NULL,
  `size_id` bigint(20) UNSIGNED DEFAULT NULL,
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL,
  `product_id` bigint(20) UNSIGNED NOT NULL,
>>>>>>> a732303a31819f04be6bd3d74026a9e84e113f87
  `deleted_at` timestamp NULL DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Đang đổ dữ liệu cho bảng `variant_products`
--

<<<<<<< HEAD
INSERT INTO `variant_products` (`id`, `image`, `sale_price`, `quantity`, `stock`, `color`, `sizes`, `product_id`, `created_at`, `updated_at`, `deleted_at`) VALUES
(1, '', 6936624.00, 401, 11, 'đen', '45', NULL, '2024-10-28 01:48:24', '2024-10-28 01:48:24', NULL),
(2, '', 3904167.00, 243, 39, 'trắng', '39', NULL, '2024-10-28 01:54:18', '2024-10-28 01:54:18', NULL),
(3, '', 1509403.00, 182, 42, 'đen', '38', NULL, '2024-10-28 01:54:18', '2024-10-28 01:54:18', NULL),
(4, '', 1267804.00, 442, 40, 'đen', '41', NULL, '2024-10-28 01:54:18', '2024-10-28 01:54:18', NULL),
(5, '', 6494593.00, 220, 30, 'trắng', '39', NULL, '2024-10-28 01:54:18', '2024-10-28 01:54:18', NULL),
(6, '', 2791105.00, 298, 25, 'trắng', '43', NULL, '2024-10-28 01:54:18', '2024-10-28 01:54:18', NULL),
(7, '', 6959815.00, 214, 16, 'đen', '40', NULL, '2024-10-28 01:54:18', '2024-10-28 01:54:18', NULL),
(8, '', 3475949.00, 303, 24, 'trắng', '41', NULL, '2024-10-28 01:54:18', '2024-10-28 01:54:18', NULL),
(9, '', 2115348.00, 318, 13, 'trắng', '42', NULL, '2024-10-28 01:54:18', '2024-10-28 01:54:18', NULL),
(10, '', 9034731.00, 135, 16, 'trắng', '38', NULL, '2024-10-28 01:54:18', '2024-10-28 01:54:18', NULL),
(11, '', 1310225.00, 162, 15, 'đen', '36', NULL, '2024-10-28 01:54:18', '2024-10-28 01:54:18', NULL);
=======
INSERT INTO `variant_products` (`id`, `image`, `import_price`, `listed_price`, `sale_price`, `quantity`, `stock`, `color_id`, `size_id`, `created_at`, `updated_at`, `product_id`, `deleted_at`) VALUES
(18, '', 5093490.00, 5143490.00, 4902438.00, 356, 47, 3, 6, '2024-10-22 10:02:36', '2024-10-22 10:02:36', 10, NULL),
(19, '', 6435529.00, 6485529.00, 6396839.00, 483, 11, 1, 9, '2024-10-22 10:02:36', '2024-10-22 10:02:36', 8, NULL),
(20, '', 537800.00, 587800.00, -171676.00, 483, 41, 9, 3, '2024-10-22 10:02:36', '2024-10-22 10:02:36', 10, NULL),
(21, '', 9949336.00, 9999336.00, 9122990.00, 282, 27, 9, 7, '2024-10-22 10:02:36', '2024-10-22 10:02:36', 2, NULL),
(22, '', 4441137.00, 4491137.00, 3658273.00, 80, 39, 3, 6, '2024-10-22 10:02:36', '2024-10-22 10:02:36', 2, NULL),
(23, '', 4162272.00, 4212272.00, 4047033.00, 450, 39, 9, 8, '2024-10-22 10:02:36', '2024-10-22 10:02:36', 3, NULL),
(24, '', 2074117.00, 2124117.00, 1496667.00, 464, 33, 4, 3, '2024-10-22 10:02:36', '2024-10-22 10:02:36', 4, NULL),
(25, '', 6797024.00, 6847024.00, 6217341.00, 115, 14, 4, 8, '2024-10-22 10:02:36', '2024-10-22 10:02:36', 4, NULL),
(26, '', 4536413.00, 4586413.00, 3664541.00, 335, 49, 7, 6, '2024-10-22 10:02:36', '2024-10-22 10:02:36', 6, NULL),
(27, '', 1731571.00, 1781571.00, 1307936.00, 187, 38, 2, 8, '2024-10-22 10:02:36', '2024-10-22 10:02:36', 1, NULL);
>>>>>>> a732303a31819f04be6bd3d74026a9e84e113f87

-- --------------------------------------------------------

--
-- Cấu trúc bảng cho bảng `vouchers`
--

CREATE TABLE `vouchers` (
  `id` bigint(20) UNSIGNED NOT NULL,
  `discount_code` varchar(20) NOT NULL,
<<<<<<< HEAD
=======
  `permanent` tinyint(1) DEFAULT NULL,
>>>>>>> a732303a31819f04be6bd3d74026a9e84e113f87
  `percent` decimal(5,2) DEFAULT NULL,
  `condition` longtext NOT NULL,
  `status` enum('active','deactive') NOT NULL,
  `start_date` date NOT NULL,
  `end_date` date NOT NULL,
  `limit` text DEFAULT NULL,
  `product_ids` varchar(40) NOT NULL,
<<<<<<< HEAD
  `user_ids` bigint(20) UNSIGNED DEFAULT NULL,
=======
  `user_id` bigint(20) UNSIGNED DEFAULT NULL,
>>>>>>> a732303a31819f04be6bd3d74026a9e84e113f87
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Đang đổ dữ liệu cho bảng `vouchers`
--

<<<<<<< HEAD
INSERT INTO `vouchers` (`id`, `discount_code`, `percent`, `condition`, `status`, `start_date`, `end_date`, `limit`, `product_ids`, `user_ids`, `created_at`, `updated_at`) VALUES
(1, 'ABC84WN', 23.31, 'Commodi reiciendis voluptatum expedita aut cum debitis et. Suscipit harum ut ratione cum.', 'active', '2024-10-22', '2024-11-14', '9', '2,5', 5, '2024-10-22 10:09:36', '2024-10-22 10:09:36'),
(2, 'ABC80LW', 31.59, 'Quis eligendi voluptatibus amet. Nemo omnis quis id commodi.', 'active', '2024-10-22', '2024-11-01', '6', '5,2', 5, '2024-10-22 10:09:36', '2024-10-22 10:09:36'),
(3, 'ABC27WP', 23.95, 'Eum velit quia et libero. Accusantium fuga amet et. Sequi et omnis quasi qui maiores et.', 'active', '2024-10-22', '2024-11-06', '7', '4', 4, '2024-10-22 10:09:36', '2024-10-22 10:09:36'),
(4, 'ABC52ER', 6.61, 'Vero dicta est repellendus cumque atque. Deserunt excepturi iusto velit possimus illo.', 'active', '2024-10-22', '2024-11-04', '7', '2', 2, '2024-10-22 10:09:36', '2024-10-22 10:09:36'),
(5, 'ABC17WS', 49.53, 'Ab itaque neque et aut eius. Velit sunt porro architecto itaque dignissimos.', 'active', '2024-10-22', '2024-11-07', '9', '5', 3, '2024-10-22 10:09:36', '2024-10-22 10:09:36');
=======
INSERT INTO `vouchers` (`id`, `discount_code`, `permanent`, `percent`, `condition`, `status`, `start_date`, `end_date`, `limit`, `product_ids`, `user_id`, `created_at`, `updated_at`) VALUES
(1, 'ABC84WN', 1, 23.31, 'Commodi reiciendis voluptatum expedita aut cum debitis et. Suscipit harum ut ratione cum.', 'active', '2024-10-22', '2024-11-14', '9', '2,5', 5, '2024-10-22 10:09:36', '2024-10-22 10:09:36'),
(2, 'ABC80LW', 0, 31.59, 'Quis eligendi voluptatibus amet. Nemo omnis quis id commodi.', 'active', '2024-10-22', '2024-11-01', '6', '5,2', 5, '2024-10-22 10:09:36', '2024-10-22 10:09:36'),
(3, 'ABC27WP', 1, 23.95, 'Eum velit quia et libero. Accusantium fuga amet et. Sequi et omnis quasi qui maiores et.', 'active', '2024-10-22', '2024-11-06', '7', '4', 4, '2024-10-22 10:09:36', '2024-10-22 10:09:36'),
(4, 'ABC52ER', 1, 6.61, 'Vero dicta est repellendus cumque atque. Deserunt excepturi iusto velit possimus illo.', 'active', '2024-10-22', '2024-11-04', '7', '2', 2, '2024-10-22 10:09:36', '2024-10-22 10:09:36'),
(5, 'ABC17WS', 0, 49.53, 'Ab itaque neque et aut eius. Velit sunt porro architecto itaque dignissimos.', 'active', '2024-10-22', '2024-11-07', '9', '5', 3, '2024-10-22 10:09:36', '2024-10-22 10:09:36');

-- --------------------------------------------------------

--
-- Cấu trúc bảng cho bảng `vouchers_users`
--

CREATE TABLE `vouchers_users` (
  `id` bigint(20) UNSIGNED NOT NULL,
  `user_id` bigint(20) UNSIGNED NOT NULL,
  `voucher_id` bigint(20) UNSIGNED NOT NULL,
  `code` varchar(20) NOT NULL,
  `start_date` date NOT NULL,
  `end_date` date NOT NULL,
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL,
  `deleted_at` timestamp NULL DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Đang đổ dữ liệu cho bảng `vouchers_users`
--

INSERT INTO `vouchers_users` (`id`, `user_id`, `voucher_id`, `code`, `start_date`, `end_date`, `created_at`, `updated_at`, `deleted_at`) VALUES
(1, 4, 4, 'ABC81DO', '2024-10-22', '2025-06-29', '2024-10-22 10:44:02', '2024-10-22 10:44:02', NULL),
(2, 4, 4, 'ABC56OC', '2024-10-22', '2025-06-28', '2024-10-22 10:44:02', '2024-10-22 10:44:02', NULL),
(3, 3, 2, 'ABC91FF', '2024-10-22', '2025-05-21', '2024-10-22 10:44:02', '2024-10-22 10:44:02', NULL),
(4, 3, 3, 'ABC58JL', '2024-10-22', '2024-12-02', '2024-10-22 10:44:02', '2024-10-22 10:44:02', NULL),
(5, 4, 3, 'ABC40NX', '2024-10-22', '2025-07-06', '2024-10-22 10:44:02', '2024-10-22 10:44:02', NULL);
>>>>>>> a732303a31819f04be6bd3d74026a9e84e113f87

--
-- Chỉ mục cho các bảng đã đổ
--

--
-- Chỉ mục cho bảng `bonuts_points`
--
ALTER TABLE `bonuts_points`
  ADD PRIMARY KEY (`id`),
  ADD KEY `bonuts_points_user_id_foreign` (`user_id`);

--
-- Chỉ mục cho bảng `brands`
--
ALTER TABLE `brands`
  ADD PRIMARY KEY (`id`);

--
-- Chỉ mục cho bảng `carts`
--
ALTER TABLE `carts`
  ADD PRIMARY KEY (`id`),
  ADD KEY `carts_user_id_foreign` (`user_id`),
  ADD KEY `carts_product_id_foreign` (`product_id`),
  ADD KEY `carts_variant_id_foreign` (`variant_id`);

--
-- Chỉ mục cho bảng `categories`
--
ALTER TABLE `categories`
  ADD PRIMARY KEY (`id`);

--
<<<<<<< HEAD
=======
-- Chỉ mục cho bảng `colors`
--
ALTER TABLE `colors`
  ADD PRIMARY KEY (`id`);

--
>>>>>>> a732303a31819f04be6bd3d74026a9e84e113f87
-- Chỉ mục cho bảng `failed_jobs`
--
ALTER TABLE `failed_jobs`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `failed_jobs_uuid_unique` (`uuid`);

--
-- Chỉ mục cho bảng `favourite_products`
--
ALTER TABLE `favourite_products`
  ADD PRIMARY KEY (`id`),
  ADD KEY `favourite_products_user_id_foreign` (`user_id`),
  ADD KEY `favourite_products_product_id_foreign` (`product_id`);

--
-- Chỉ mục cho bảng `inventories`
--
ALTER TABLE `inventories`
  ADD PRIMARY KEY (`id`),
<<<<<<< HEAD
=======
  ADD KEY `inventories_provide_id_foreign` (`provide_id`),
>>>>>>> a732303a31819f04be6bd3d74026a9e84e113f87
  ADD KEY `inventories_product_id_foreign` (`product_id`),
  ADD KEY `inventories_variant_id_foreign` (`variant_id`);

--
-- Chỉ mục cho bảng `migrations`
--
ALTER TABLE `migrations`
  ADD PRIMARY KEY (`id`);

--
-- Chỉ mục cho bảng `orders`
--
ALTER TABLE `orders`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `orders_order_code_unique` (`order_code`),
  ADD KEY `orders_user_id_foreign` (`user_id`),
  ADD KEY `orders_discount_id_foreign` (`discount_id`);

--
<<<<<<< HEAD
-- Chỉ mục cho bảng `order_items`
--
ALTER TABLE `order_items`
  ADD PRIMARY KEY (`id`),
  ADD KEY `order_items_order_id_foreign` (`order_id`),
  ADD KEY `order_items_product_id_foreign` (`product_id`);
=======
-- Chỉ mục cho bảng `orders_details`
--
ALTER TABLE `orders_details`
  ADD PRIMARY KEY (`id`),
  ADD KEY `orders_details_product_id_foreign` (`product_id`),
  ADD KEY `orders_details_variant_id_foreign` (`variant_id`),
  ADD KEY `orders_details_user_id_foreign` (`user_id`),
  ADD KEY `orders_details_order_id_foreign` (`order_id`);

--
-- Chỉ mục cho bảng `orders_histories`
--
ALTER TABLE `orders_histories`
  ADD PRIMARY KEY (`id`),
  ADD KEY `orders_histories_user_id_foreign` (`user_id`),
  ADD KEY `orders_histories_bill_id_foreign` (`bill_id`);
>>>>>>> a732303a31819f04be6bd3d74026a9e84e113f87

--
-- Chỉ mục cho bảng `password_reset_tokens`
--
ALTER TABLE `password_reset_tokens`
  ADD PRIMARY KEY (`email`);

--
-- Chỉ mục cho bảng `personal_access_tokens`
--
ALTER TABLE `personal_access_tokens`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `personal_access_tokens_token_unique` (`token`),
  ADD KEY `personal_access_tokens_tokenable_type_tokenable_id_index` (`tokenable_type`,`tokenable_id`);

--
<<<<<<< HEAD
=======
-- Chỉ mục cho bảng `photo_libaries`
--
ALTER TABLE `photo_libaries`
  ADD PRIMARY KEY (`id`),
  ADD KEY `photo_libaries_product_id_foreign` (`product_id`);

--
>>>>>>> a732303a31819f04be6bd3d74026a9e84e113f87
-- Chỉ mục cho bảng `posts`
--
ALTER TABLE `posts`
  ADD PRIMARY KEY (`id`),
  ADD KEY `posts_user_id_foreign` (`user_id`);

--
<<<<<<< HEAD
=======
-- Chỉ mục cho bảng `post_details`
--
ALTER TABLE `post_details`
  ADD PRIMARY KEY (`id`),
  ADD KEY `post_details_post_id_foreign` (`post_id`);

--
>>>>>>> a732303a31819f04be6bd3d74026a9e84e113f87
-- Chỉ mục cho bảng `products`
--
ALTER TABLE `products`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `products_product_code_unique` (`product_code`),
  ADD KEY `products_category_id_foreign` (`category_id`),
  ADD KEY `products_brand_id_foreign` (`brand_id`);

--
-- Chỉ mục cho bảng `reviews`
--
ALTER TABLE `reviews`
  ADD PRIMARY KEY (`id`),
  ADD KEY `reviews_user_id_foreign` (`user_id`),
  ADD KEY `reviews_product_id_foreign` (`product_id`);

--
<<<<<<< HEAD
=======
-- Chỉ mục cho bảng `roles`
--
ALTER TABLE `roles`
  ADD PRIMARY KEY (`id`);

--
-- Chỉ mục cho bảng `sizes`
--
ALTER TABLE `sizes`
  ADD PRIMARY KEY (`id`);

--
-- Chỉ mục cho bảng `slides`
--
ALTER TABLE `slides`
  ADD PRIMARY KEY (`id`);

--
-- Chỉ mục cho bảng `suppliers`
--
ALTER TABLE `suppliers`
  ADD PRIMARY KEY (`id`);

--
>>>>>>> a732303a31819f04be6bd3d74026a9e84e113f87
-- Chỉ mục cho bảng `users`
--
ALTER TABLE `users`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `users_user_code_unique` (`user_code`),
  ADD UNIQUE KEY `users_email_unique` (`email`);

--
-- Chỉ mục cho bảng `variant_products`
--
ALTER TABLE `variant_products`
  ADD PRIMARY KEY (`id`),
<<<<<<< HEAD
=======
  ADD KEY `variant_products_color_id_foreign` (`color_id`),
  ADD KEY `variant_products_size_id_foreign` (`size_id`),
>>>>>>> a732303a31819f04be6bd3d74026a9e84e113f87
  ADD KEY `variant_products_product_id_foreign` (`product_id`);

--
-- Chỉ mục cho bảng `vouchers`
--
ALTER TABLE `vouchers`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `vouchers_discount_code_unique` (`discount_code`),
<<<<<<< HEAD
  ADD KEY `vouchers_user_id_foreign` (`user_ids`);
=======
  ADD KEY `vouchers_user_id_foreign` (`user_id`);

--
-- Chỉ mục cho bảng `vouchers_users`
--
ALTER TABLE `vouchers_users`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `vouchers_users_code_unique` (`code`),
  ADD KEY `vouchers_users_user_id_foreign` (`user_id`),
  ADD KEY `vouchers_users_voucher_id_foreign` (`voucher_id`);
>>>>>>> a732303a31819f04be6bd3d74026a9e84e113f87

--
-- AUTO_INCREMENT cho các bảng đã đổ
--

--
-- AUTO_INCREMENT cho bảng `bonuts_points`
--
ALTER TABLE `bonuts_points`
  MODIFY `id` bigint(20) UNSIGNED NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=132;

--
-- AUTO_INCREMENT cho bảng `brands`
--
ALTER TABLE `brands`
  MODIFY `id` bigint(20) UNSIGNED NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=157;

--
-- AUTO_INCREMENT cho bảng `carts`
--
ALTER TABLE `carts`
<<<<<<< HEAD
  MODIFY `id` bigint(20) UNSIGNED NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=7;
=======
  MODIFY `id` bigint(20) UNSIGNED NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=121;
>>>>>>> a732303a31819f04be6bd3d74026a9e84e113f87

--
-- AUTO_INCREMENT cho bảng `categories`
--
ALTER TABLE `categories`
  MODIFY `id` bigint(20) UNSIGNED NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=116;

--
<<<<<<< HEAD
=======
-- AUTO_INCREMENT cho bảng `colors`
--
ALTER TABLE `colors`
  MODIFY `id` bigint(20) UNSIGNED NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=231;

--
>>>>>>> a732303a31819f04be6bd3d74026a9e84e113f87
-- AUTO_INCREMENT cho bảng `failed_jobs`
--
ALTER TABLE `failed_jobs`
  MODIFY `id` bigint(20) UNSIGNED NOT NULL AUTO_INCREMENT;

--
-- AUTO_INCREMENT cho bảng `favourite_products`
--
ALTER TABLE `favourite_products`
  MODIFY `id` bigint(20) UNSIGNED NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=221;

--
-- AUTO_INCREMENT cho bảng `inventories`
--
ALTER TABLE `inventories`
<<<<<<< HEAD
  MODIFY `id` bigint(20) UNSIGNED NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=11;
=======
  MODIFY `id` bigint(20) UNSIGNED NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=201;
>>>>>>> a732303a31819f04be6bd3d74026a9e84e113f87

--
-- AUTO_INCREMENT cho bảng `migrations`
--
ALTER TABLE `migrations`
<<<<<<< HEAD
  MODIFY `id` int(10) UNSIGNED NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=52;
=======
  MODIFY `id` int(10) UNSIGNED NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=30;
>>>>>>> a732303a31819f04be6bd3d74026a9e84e113f87

--
-- AUTO_INCREMENT cho bảng `orders`
--
ALTER TABLE `orders`
  MODIFY `id` bigint(20) UNSIGNED NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=90;

--
<<<<<<< HEAD
-- AUTO_INCREMENT cho bảng `order_items`
--
ALTER TABLE `order_items`
  MODIFY `id` bigint(20) UNSIGNED NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=6;
=======
-- AUTO_INCREMENT cho bảng `orders_details`
--
ALTER TABLE `orders_details`
  MODIFY `id` bigint(20) UNSIGNED NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=84;

--
-- AUTO_INCREMENT cho bảng `orders_histories`
--
ALTER TABLE `orders_histories`
  MODIFY `id` bigint(20) UNSIGNED NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=10;
>>>>>>> a732303a31819f04be6bd3d74026a9e84e113f87

--
-- AUTO_INCREMENT cho bảng `personal_access_tokens`
--
ALTER TABLE `personal_access_tokens`
<<<<<<< HEAD
  MODIFY `id` bigint(20) UNSIGNED NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=5;
=======
  MODIFY `id` bigint(20) UNSIGNED NOT NULL AUTO_INCREMENT;

--
-- AUTO_INCREMENT cho bảng `photo_libaries`
--
ALTER TABLE `photo_libaries`
  MODIFY `id` bigint(20) UNSIGNED NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=134;
>>>>>>> a732303a31819f04be6bd3d74026a9e84e113f87

--
-- AUTO_INCREMENT cho bảng `posts`
--
ALTER TABLE `posts`
<<<<<<< HEAD
  MODIFY `id` bigint(20) UNSIGNED NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=12;
=======
  MODIFY `id` bigint(20) UNSIGNED NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=51;

--
-- AUTO_INCREMENT cho bảng `post_details`
--
ALTER TABLE `post_details`
  MODIFY `id` bigint(20) UNSIGNED NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=47;
>>>>>>> a732303a31819f04be6bd3d74026a9e84e113f87

--
-- AUTO_INCREMENT cho bảng `products`
--
ALTER TABLE `products`
<<<<<<< HEAD
  MODIFY `id` bigint(20) UNSIGNED NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=93;
=======
  MODIFY `id` bigint(20) UNSIGNED NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=73;
>>>>>>> a732303a31819f04be6bd3d74026a9e84e113f87

--
-- AUTO_INCREMENT cho bảng `reviews`
--
ALTER TABLE `reviews`
  MODIFY `id` bigint(20) UNSIGNED NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=8;

--
<<<<<<< HEAD
-- AUTO_INCREMENT cho bảng `users`
--
ALTER TABLE `users`
  MODIFY `id` bigint(20) UNSIGNED NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=37;
=======
-- AUTO_INCREMENT cho bảng `roles`
--
ALTER TABLE `roles`
  MODIFY `id` bigint(20) UNSIGNED NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=4;

--
-- AUTO_INCREMENT cho bảng `sizes`
--
ALTER TABLE `sizes`
  MODIFY `id` bigint(20) UNSIGNED NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=21;

--
-- AUTO_INCREMENT cho bảng `slides`
--
ALTER TABLE `slides`
  MODIFY `id` bigint(20) UNSIGNED NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=11;

--
-- AUTO_INCREMENT cho bảng `suppliers`
--
ALTER TABLE `suppliers`
  MODIFY `id` bigint(20) UNSIGNED NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=15;

--
-- AUTO_INCREMENT cho bảng `users`
--
ALTER TABLE `users`
  MODIFY `id` bigint(20) UNSIGNED NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=6;
>>>>>>> a732303a31819f04be6bd3d74026a9e84e113f87

--
-- AUTO_INCREMENT cho bảng `variant_products`
--
ALTER TABLE `variant_products`
<<<<<<< HEAD
  MODIFY `id` bigint(20) UNSIGNED NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=12;
=======
  MODIFY `id` bigint(20) UNSIGNED NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=28;
>>>>>>> a732303a31819f04be6bd3d74026a9e84e113f87

--
-- AUTO_INCREMENT cho bảng `vouchers`
--
ALTER TABLE `vouchers`
  MODIFY `id` bigint(20) UNSIGNED NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=6;

--
<<<<<<< HEAD
=======
-- AUTO_INCREMENT cho bảng `vouchers_users`
--
ALTER TABLE `vouchers_users`
  MODIFY `id` bigint(20) UNSIGNED NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=6;

--
>>>>>>> a732303a31819f04be6bd3d74026a9e84e113f87
-- Các ràng buộc cho các bảng đã đổ
--

--
-- Các ràng buộc cho bảng `bonuts_points`
--
ALTER TABLE `bonuts_points`
  ADD CONSTRAINT `bonuts_points_user_id_foreign` FOREIGN KEY (`user_id`) REFERENCES `users` (`id`) ON DELETE SET NULL;

--
-- Các ràng buộc cho bảng `carts`
--
ALTER TABLE `carts`
  ADD CONSTRAINT `carts_product_id_foreign` FOREIGN KEY (`product_id`) REFERENCES `products` (`id`) ON DELETE CASCADE,
  ADD CONSTRAINT `carts_user_id_foreign` FOREIGN KEY (`user_id`) REFERENCES `users` (`id`) ON DELETE CASCADE,
  ADD CONSTRAINT `carts_variant_id_foreign` FOREIGN KEY (`variant_id`) REFERENCES `variant_products` (`id`) ON DELETE SET NULL;

--
-- Các ràng buộc cho bảng `favourite_products`
--
ALTER TABLE `favourite_products`
  ADD CONSTRAINT `favourite_products_product_id_foreign` FOREIGN KEY (`product_id`) REFERENCES `products` (`id`) ON DELETE SET NULL,
  ADD CONSTRAINT `favourite_products_user_id_foreign` FOREIGN KEY (`user_id`) REFERENCES `users` (`id`) ON DELETE SET NULL;

--
-- Các ràng buộc cho bảng `inventories`
--
ALTER TABLE `inventories`
  ADD CONSTRAINT `inventories_product_id_foreign` FOREIGN KEY (`product_id`) REFERENCES `products` (`id`) ON DELETE SET NULL,
<<<<<<< HEAD
=======
  ADD CONSTRAINT `inventories_provide_id_foreign` FOREIGN KEY (`provide_id`) REFERENCES `suppliers` (`id`) ON DELETE SET NULL,
>>>>>>> a732303a31819f04be6bd3d74026a9e84e113f87
  ADD CONSTRAINT `inventories_variant_id_foreign` FOREIGN KEY (`variant_id`) REFERENCES `variant_products` (`id`) ON DELETE SET NULL;

--
-- Các ràng buộc cho bảng `orders`
--
ALTER TABLE `orders`
  ADD CONSTRAINT `orders_discount_id_foreign` FOREIGN KEY (`discount_id`) REFERENCES `vouchers` (`id`) ON DELETE SET NULL,
  ADD CONSTRAINT `orders_user_id_foreign` FOREIGN KEY (`user_id`) REFERENCES `users` (`id`) ON DELETE CASCADE;

--
<<<<<<< HEAD
-- Các ràng buộc cho bảng `order_items`
--
ALTER TABLE `order_items`
  ADD CONSTRAINT `order_items_order_id_foreign` FOREIGN KEY (`order_id`) REFERENCES `orders` (`id`) ON DELETE CASCADE,
  ADD CONSTRAINT `order_items_product_id_foreign` FOREIGN KEY (`product_id`) REFERENCES `products` (`id`) ON DELETE SET NULL;
=======
-- Các ràng buộc cho bảng `orders_details`
--
ALTER TABLE `orders_details`
  ADD CONSTRAINT `orders_details_order_id_foreign` FOREIGN KEY (`order_id`) REFERENCES `orders` (`id`) ON DELETE SET NULL,
  ADD CONSTRAINT `orders_details_product_id_foreign` FOREIGN KEY (`product_id`) REFERENCES `products` (`id`) ON DELETE SET NULL,
  ADD CONSTRAINT `orders_details_user_id_foreign` FOREIGN KEY (`user_id`) REFERENCES `users` (`id`) ON DELETE SET NULL,
  ADD CONSTRAINT `orders_details_variant_id_foreign` FOREIGN KEY (`variant_id`) REFERENCES `variant_products` (`id`) ON DELETE SET NULL;

--
-- Các ràng buộc cho bảng `orders_histories`
--
ALTER TABLE `orders_histories`
  ADD CONSTRAINT `orders_histories_bill_id_foreign` FOREIGN KEY (`bill_id`) REFERENCES `orders_details` (`id`) ON DELETE SET NULL,
  ADD CONSTRAINT `orders_histories_user_id_foreign` FOREIGN KEY (`user_id`) REFERENCES `users` (`id`) ON DELETE SET NULL;

--
-- Các ràng buộc cho bảng `photo_libaries`
--
ALTER TABLE `photo_libaries`
  ADD CONSTRAINT `photo_libaries_product_id_foreign` FOREIGN KEY (`product_id`) REFERENCES `products` (`id`) ON DELETE SET NULL;
>>>>>>> a732303a31819f04be6bd3d74026a9e84e113f87

--
-- Các ràng buộc cho bảng `posts`
--
ALTER TABLE `posts`
  ADD CONSTRAINT `posts_user_id_foreign` FOREIGN KEY (`user_id`) REFERENCES `users` (`id`);

--
<<<<<<< HEAD
=======
-- Các ràng buộc cho bảng `post_details`
--
ALTER TABLE `post_details`
  ADD CONSTRAINT `post_details_post_id_foreign` FOREIGN KEY (`post_id`) REFERENCES `posts` (`id`) ON DELETE CASCADE;

--
>>>>>>> a732303a31819f04be6bd3d74026a9e84e113f87
-- Các ràng buộc cho bảng `products`
--
ALTER TABLE `products`
  ADD CONSTRAINT `products_brand_id_foreign` FOREIGN KEY (`brand_id`) REFERENCES `brands` (`id`) ON DELETE SET NULL,
  ADD CONSTRAINT `products_category_id_foreign` FOREIGN KEY (`category_id`) REFERENCES `categories` (`id`) ON DELETE SET NULL;

--
-- Các ràng buộc cho bảng `reviews`
--
ALTER TABLE `reviews`
  ADD CONSTRAINT `reviews_product_id_foreign` FOREIGN KEY (`product_id`) REFERENCES `products` (`id`) ON DELETE SET NULL,
  ADD CONSTRAINT `reviews_user_id_foreign` FOREIGN KEY (`user_id`) REFERENCES `users` (`id`) ON DELETE SET NULL;

--
-- Các ràng buộc cho bảng `variant_products`
--
ALTER TABLE `variant_products`
<<<<<<< HEAD
  ADD CONSTRAINT `variant_products_product_id_foreign` FOREIGN KEY (`product_id`) REFERENCES `products` (`id`) ON DELETE SET NULL;
=======
  ADD CONSTRAINT `variant_products_color_id_foreign` FOREIGN KEY (`color_id`) REFERENCES `colors` (`id`) ON DELETE SET NULL,
  ADD CONSTRAINT `variant_products_product_id_foreign` FOREIGN KEY (`product_id`) REFERENCES `products` (`id`),
  ADD CONSTRAINT `variant_products_size_id_foreign` FOREIGN KEY (`size_id`) REFERENCES `sizes` (`id`) ON DELETE SET NULL;
>>>>>>> a732303a31819f04be6bd3d74026a9e84e113f87

--
-- Các ràng buộc cho bảng `vouchers`
--
ALTER TABLE `vouchers`
<<<<<<< HEAD
  ADD CONSTRAINT `vouchers_user_id_foreign` FOREIGN KEY (`user_ids`) REFERENCES `users` (`id`) ON DELETE SET NULL;
=======
  ADD CONSTRAINT `vouchers_user_id_foreign` FOREIGN KEY (`user_id`) REFERENCES `users` (`id`) ON DELETE SET NULL;

--
-- Các ràng buộc cho bảng `vouchers_users`
--
ALTER TABLE `vouchers_users`
  ADD CONSTRAINT `vouchers_users_user_id_foreign` FOREIGN KEY (`user_id`) REFERENCES `users` (`id`) ON DELETE CASCADE,
  ADD CONSTRAINT `vouchers_users_voucher_id_foreign` FOREIGN KEY (`voucher_id`) REFERENCES `vouchers` (`id`) ON DELETE CASCADE;
>>>>>>> a732303a31819f04be6bd3d74026a9e84e113f87
COMMIT;

/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
