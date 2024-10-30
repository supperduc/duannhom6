-- phpMyAdmin SQL Dump
-- version 5.2.1
-- https://www.phpmyadmin.net/
--
-- Máy chủ: 127.0.0.1
-- Thời gian đã tạo: Th10 30, 2024 lúc 02:49 PM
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
  `updated_at` timestamp NULL DEFAULT NULL,
  `deleted_at` timestamp NULL DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Đang đổ dữ liệu cho bảng `bonuts_points`
--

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
(11, 1, 796, 221, 97, '2024-10-22 09:52:37', '2024-10-22 09:52:37', NULL),
(12, 5, 854, 479, 24, '2024-10-22 09:54:10', '2024-10-22 09:54:10', NULL),
(13, 1, 277, 375, 59, '2024-10-22 09:54:10', '2024-10-22 09:54:10', NULL),
(14, 4, 201, 206, 7, '2024-10-22 09:54:10', '2024-10-26 19:03:29', NULL),
(15, 5, 738, 391, 44, '2024-10-22 09:54:10', '2024-10-26 19:04:00', NULL);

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

--
-- Đang đổ dữ liệu cho bảng `carts`
--

INSERT INTO `carts` (`id`, `user_id`, `product_id`, `variant_id`, `quantity`, `price`, `total_price`, `created_at`, `updated_at`, `deleted_at`) VALUES
(1, 5, 5, NULL, 2, 31581.00, 63162.00, '2024-10-28 06:30:38', '2024-10-28 06:30:38', NULL),
(2, 5, 7, NULL, 2, 31581.00, 63162.00, '2024-10-28 06:30:38', '2024-10-28 06:30:38', NULL),
(4, 5, 6, 6, 8, 10569.00, 84552.00, '2024-10-28 06:31:42', '2024-10-28 06:31:42', NULL),
(5, 4, 8, NULL, 8, 10569.00, 84552.00, '2024-10-28 06:31:42', '2024-10-28 06:31:42', NULL),
(6, 2, 8, 9, 8, 10569.00, 84552.00, '2024-10-28 06:31:42', '2024-10-28 06:31:42', NULL);

-- --------------------------------------------------------

--
-- Cấu trúc bảng cho bảng `categories`
--

CREATE TABLE `categories` (
  `id` bigint(20) UNSIGNED NOT NULL,
  `name` varchar(100) NOT NULL,
  `slug` varchar(100) DEFAULT NULL,
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Đang đổ dữ liệu cho bảng `categories`
--

INSERT INTO `categories` (`id`, `name`, `slug`, `created_at`, `updated_at`) VALUES
(1, 'Giày chạy bộ', 'Giay-chay-bo', NULL, NULL),
(2, 'Giày đá bóng', 'Giay-da-bong', NULL, NULL),
(3, 'Giày thời trang', 'Giay-thoi-trang', NULL, NULL),
(4, 'Giày bóng rổ', 'Giay-bong-ro', NULL, NULL),
(5, 'Giày leo núi', 'Giay-leo-nui', NULL, NULL);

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
  `updated_at` timestamp NULL DEFAULT NULL,
  `deleted_at` timestamp NULL DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Đang đổ dữ liệu cho bảng `favourite_products`
--

INSERT INTO `favourite_products` (`id`, `user_id`, `product_id`, `created_at`, `updated_at`, `deleted_at`) VALUES
(1, 1, 1, '2024-10-22 10:04:04', '2024-10-26 20:12:37', NULL),
(2, 1, 7, '2024-10-22 10:04:04', '2024-10-22 10:04:04', NULL),
(3, 1, 1, '2024-10-22 10:04:04', '2024-10-22 10:04:04', NULL),
(4, 1, 9, '2024-10-22 10:04:04', '2024-10-22 10:04:04', NULL),
(5, 3, 6, '2024-10-22 10:04:04', '2024-10-22 10:04:04', NULL),
(6, 2, 5, '2024-10-22 10:04:04', '2024-10-22 10:04:04', NULL),
(7, 1, 2, '2024-10-22 10:04:04', '2024-10-22 10:04:04', NULL),
(8, 5, 9, '2024-10-22 10:04:04', '2024-10-22 10:04:04', NULL),
(9, 5, 8, '2024-10-22 10:04:04', '2024-10-22 10:04:04', NULL),
(10, 4, 6, '2024-10-22 10:04:04', '2024-10-22 10:04:04', NULL);

-- --------------------------------------------------------

--
-- Cấu trúc bảng cho bảng `inventories`
--

CREATE TABLE `inventories` (
  `id` bigint(20) UNSIGNED NOT NULL,
  `product_id` bigint(20) UNSIGNED DEFAULT NULL,
  `variant_id` bigint(20) UNSIGNED DEFAULT NULL,
  `quantity` int(11) NOT NULL,
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Đang đổ dữ liệu cho bảng `inventories`
--

INSERT INTO `inventories` (`id`, `product_id`, `variant_id`, `quantity`, `created_at`, `updated_at`) VALUES
(1, 3, 3, 5, '2024-10-29 07:03:21', '2024-10-29 07:03:21'),
(2, 7, 5, 3, '2024-10-29 07:03:21', '2024-10-29 07:03:21'),
(3, 4, 3, 1, '2024-10-29 07:03:21', '2024-10-29 07:03:21'),
(4, 1, 6, 4, '2024-10-29 07:03:21', '2024-10-29 07:03:21'),
(5, 9, 6, 4, '2024-10-29 07:03:21', '2024-10-29 07:03:21'),
(6, 6, 8, 2, '2024-10-29 07:03:21', '2024-10-29 07:03:21'),
(7, 8, 1, 4, '2024-10-29 07:03:21', '2024-10-29 07:03:21'),
(8, 2, 9, 4, '2024-10-29 07:03:21', '2024-10-29 07:03:21'),
(9, 1, 9, 5, '2024-10-29 07:03:21', '2024-10-29 07:03:21'),
(10, 1, 7, 2, '2024-10-29 07:03:21', '2024-10-29 07:03:21');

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
  `date` datetime DEFAULT NULL,
  `discount_id` bigint(20) UNSIGNED DEFAULT NULL,
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Đang đổ dữ liệu cho bảng `orders`
--

INSERT INTO `orders` (`id`, `order_code`, `status`, `payment_method`, `name`, `email`, `phone`, `address`, `user_id`, `date`, `discount_id`, `created_at`, `updated_at`) VALUES
(1, 'ABC28TL', 'dgh', 'cod', 'Everardo Marquardt', 'bayer.laverna@dibbert.com', '845-245-7749', '1086 Leola Motorway Suite 265\nShieldsmouth, MA 08739-2458', NULL, NULL, NULL, '2024-10-22 10:08:11', '2024-10-22 10:08:11'),
(2, 'ABC97UZ', 'dgh', 'cod', 'Derrick Crona', 'xwolf@hotmail.com', '254.299.2723', '8629 Haley Plaza Suite 839\nVivienneshire, KY 91740', NULL, NULL, NULL, '2024-10-22 10:08:11', '2024-10-22 10:08:11'),
(3, 'ABC53MQ', 'dh', 'cod', 'Miss Kiara Smith PhD', 'hhand@herman.info', '+1-628-538-4142', '8615 Magdalen Rapid Apt. 971\nHackettmouth, MA 28202', 1, NULL, NULL, '2024-10-22 10:08:11', '2024-10-22 10:08:11'),
(5, 'ABC26YR', 'clh', 'cod', 'Dr. Clara Kuhlman', 'jacobson.hilton@yahoo.com', '985.681.3833', '6193 Albertha Union Suite 786\nSipesstad, OH 10796', 5, NULL, NULL, '2024-10-22 10:10:00', '2024-10-22 10:10:00'),
(6, 'ABC07JQ', 'cxn', 'online', 'Ashly Gerhold', 'roberto90@gaylord.com', '+1 (740) 584-9233', '5181 Torphy Bridge\nPinkieview, OR 84252-9834', 2, NULL, 1, '2024-10-22 10:10:00', '2024-10-22 10:10:00'),
(7, 'ABC00BF', 'dgh', 'online', 'Mr. Dejon Lockman DDS', 'lemuel.nikolaus@reichel.com', '+1-614-849-8688', '2182 O\'Hara Turnpike Suite 111\nDachland, TN 51886-9464', 2, NULL, NULL, '2024-10-22 10:10:00', '2024-10-22 10:10:00'),
(8, 'ABC33PP', 'clh', 'cod', 'Mr. Jackson Sanford I', 'lavern33@hermann.com', '+17065575506', '19310 Renner Mount Suite 281\nNew Isaifort, MT 28811', 3, NULL, NULL, '2024-10-22 10:10:00', '2024-10-22 10:10:00'),
(9, 'ABC33LY', 'cxn', 'cod', 'Gust Davis Jr.', 'gokeefe@hotmail.com', '(223) 205-2954', '77780 Durgan Way\nWest Athena, CA 67395', NULL, NULL, NULL, '2024-10-22 10:10:00', '2024-10-22 10:10:00'),
(10, 'ABC00WH', 'dh', 'cod', 'Bradford Kulas', 'garland.hegmann@tromp.net', '1-458-915-2188', '14033 Hertha Mountain Suite 895\nWest Emilio, VA 99794-6280', NULL, NULL, 4, '2024-10-22 10:17:20', '2024-10-22 10:17:20');

-- --------------------------------------------------------

--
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
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Đang đổ dữ liệu cho bảng `order_items`
--

INSERT INTO `order_items` (`id`, `order_id`, `product_id`, `color`, `size`, `price`, `quantity`, `total_price`, `created_at`, `updated_at`) VALUES
(1, 2, 5, 'đen', 44, 50995, 8, 407960, '2024-10-28 02:11:06', '2024-10-28 02:11:06'),
(2, 3, 3, 'đen', 45, 50995, 8, 407960, '2024-10-28 02:11:06', '2024-10-28 02:11:06'),
(3, 2, 3, 'trắng', 41, 50995, 8, 407960, '2024-10-28 02:11:06', '2024-10-28 02:11:06'),
(4, 1, 4, 'đen', 36, 50995, 8, 407960, '2024-10-28 02:11:06', '2024-10-28 02:11:06'),
(5, 3, 4, 'trắng', 44, 50995, 8, 407960, '2024-10-28 02:11:06', '2024-10-28 02:11:06');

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

--
-- Đang đổ dữ liệu cho bảng `personal_access_tokens`
--

INSERT INTO `personal_access_tokens` (`id`, `tokenable_type`, `tokenable_id`, `name`, `token`, `abilities`, `last_used_at`, `expires_at`, `created_at`, `updated_at`) VALUES
(1, 'App\\Models\\User', 13, 'API Token', '95849aad45cd985148336ee0a92c8a3d4448a6af27e8a0041c9bfd5797ac8b78', '[\"*\"]', NULL, NULL, '2024-10-29 07:42:56', '2024-10-29 07:42:56'),
(2, 'App\\Models\\User', 13, 'API Token', '53cfa184a6dd74d2effffab0b5c7af81da4df2953e165d4d13d09aa8a1452d5b', '[\"*\"]', NULL, NULL, '2024-10-29 07:48:07', '2024-10-29 07:48:07'),
(3, 'App\\Models\\User', 13, 'API Token', '7e218bba1c353707f202b7dd6a45af2e5ffdf11ce022388169078233bfffce53', '[\"*\"]', NULL, NULL, '2024-10-29 07:49:30', '2024-10-29 07:49:30'),
(4, 'App\\Models\\User', 13, 'API Token', '9087903d8a8033cdfc7765a939ce0dadae8d678ffdd33e4dc33d448f63457eed', '[\"*\"]', NULL, NULL, '2024-10-29 07:58:55', '2024-10-29 07:58:55');

-- --------------------------------------------------------

--
-- Cấu trúc bảng cho bảng `posts`
--

CREATE TABLE `posts` (
  `id` bigint(20) UNSIGNED NOT NULL,
  `user_id` bigint(20) UNSIGNED NOT NULL,
  `title` varchar(255) NOT NULL,
  `image` longtext DEFAULT NULL,
  `content` longtext NOT NULL,
  `posting_date` timestamp NULL DEFAULT NULL,
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL,
  `deleted_at` timestamp NULL DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Đang đổ dữ liệu cho bảng `posts`
--

INSERT INTO `posts` (`id`, `user_id`, `title`, `image`, `content`, `posting_date`, `created_at`, `updated_at`, `deleted_at`) VALUES
(1, 2, 'Qui quis sit ipsum ex expedita quam error.', '', 'Quas nihil non neque et. Itaque quod voluptas architecto id. Est vel qui excepturi illo neque in.\n\nBeatae iure rerum omnis dolorem et ea pariatur. Nisi minus doloremque exercitationem et deserunt sequi ad. Doloribus recusandae dicta corrupti eum nobis. Sit mollitia ducimus praesentium similique ex dolor eveniet doloribus. Fuga tempora itaque ut sunt commodi saepe.\n\nExercitationem expedita quae et incidunt voluptate. Voluptatem recusandae adipisci et voluptatum illo. Exercitationem aut doloremque quibusdam pariatur dolores et architecto dolor.', '2005-07-07 16:22:36', '2024-10-27 02:12:46', '2024-10-27 02:12:46', NULL),
(2, 2, 'Laboriosam necessitatibus aperiam consequatur blanditiis qui officiis atque facilis.', '', 'Fuga minus dolor quae qui in alias. Maiores dolore iure occaecati totam qui nostrum. Necessitatibus ullam qui consequuntur facere et. At est dicta veniam qui qui ut et.\n\nSoluta rem voluptatem nam error odit nihil. Consequatur est suscipit maiores. Qui consequatur molestiae nihil qui corrupti.\n\nQuaerat eum ut tempore et. Officia cupiditate reprehenderit quibusdam est animi. Est qui similique unde consequatur voluptatem numquam. Omnis nam dolore ea fugit commodi blanditiis dolor.', '2012-10-03 08:52:02', '2024-10-27 02:12:46', '2024-10-27 02:12:46', NULL),
(3, 2, 'Omnis velit nemo eaque nemo reprehenderit ipsum.', '', 'Quis temporibus tempore consequatur qui sint. Non dolore earum quibusdam illo eum. Corporis occaecati expedita qui tempore error aperiam et. Vero et alias et tempora atque eaque placeat sit.\n\nEnim consectetur deserunt ex repellendus autem aspernatur. Consequatur voluptatem consequuntur et fugit. At beatae sint ex iure.\n\nIste eaque pariatur doloribus similique rerum quo autem. Officiis est non quas voluptas. Quia dolor est eaque quam. Ratione odit nesciunt laudantium dicta harum fugit quis.', '1973-07-27 07:31:38', '2024-10-27 02:13:59', '2024-10-27 02:13:59', NULL),
(4, 2, 'Voluptatem possimus velit magnam fuga nesciunt beatae.', '', 'Dolorum aut quia ullam sunt fugiat. Iusto sapiente laudantium dolore. Et a rerum debitis. Ut voluptas omnis deserunt nesciunt accusantium.\n\nNesciunt corporis in quae est. Assumenda et ab eos dolor quaerat quibusdam voluptatem. Iusto harum ipsam et dolores in quae ullam. Voluptatibus reprehenderit porro itaque sed labore.\n\nPraesentium aspernatur expedita nulla mollitia. Neque molestias voluptas qui laboriosam non. Quas laboriosam dolores debitis ducimus ut assumenda.', '2023-07-28 23:17:03', '2024-10-27 02:13:59', '2024-10-27 02:13:59', NULL),
(5, 2, 'aaaaaaaaaaaaa', 'iVBORw0KGgoAAAANSUhEUgAAAWgAAAFoCAYAAAB65WHVAAAABGdBTUEAALGPC/xhBQAAACBjSFJNAAB6JgAAgIQAAPoAAACA6AAAdTAAAOpgAAA6mAAAF3CculE8AAAABmJLR0QA/wD/AP+gvaeTAAAACXBIWXMAAC4jAAAuIwF4pT92AAAAB3RJTUUH6AMdBBwZVgWbnAAAfQVJREFUeNrtfQVYXNmy9Xv3Xb/P7//eu/fOJDMTd/cQAsTd3Q3iIe4h7u6eTGziPnEXIISEuBCXibsr9e9VfU7P4eQ00NA0NKn1ffWRoC17r127alXVP/2TQCAQCAQCgUAgEAgEAoFAIBAIBAKBQCAQCAQCgUAgEAgEAoFAIBAIBAKBQCAQCAQCgUAgEAgEAoFAIBAIBAKBQCAQCAQCgUAgEAgEAoFAIBAIBAKBQCAQCAQCgUAgEAgEAoFAIBAIBAKBQCAQCAQCgUAgEAgEAoFAIBAIBAKBQCAQCAQCgUAgEAgEAoFAIBAIBAKBQCAQCAQCgUAgEAgEAoFAIBAIBAKBQCAQCAQCgUAgEAgEAoFAIBAIBAKBQCAQCAQCgUAgEAgEAoFAIBAIBAKBQCAQCAQCgUAgEAgEAoFAIBAIBAKBQCAQCAQCgUAgEAgEAoFAIBAIBAKBQCAQCAQCgUAgEAgEAoFAIBAIBAKBQCAQCAQCgUAgEAgEAoFAIBAIBAKBQCAQCAQCgUAgEAgEAoFAIBAIBAKBQCAQCAQCgUAgEAgEAoFAIBAIBAKBQCAQCAQCgUAgEAgEAoFAIBAIBAKBIPFBRLB/VvZbZb9X9hdlf1T2G+1r8iIJBAKBGwn5X5R9q6yCsj7K5ipbp2yrsgPKdipbqmyksmbKCir7q07aAoFAIHC9l/wPZfWU/ajsorJ3FDuilD1TdlzZTGUtlOVW9u/iYQsEAkHCiBn2d2W9lJ1R9sGKhT9//kwfPnygN2/esH38+NERYX9W9kjZQWVDlHkr+zcha4FAIHCOnBGSKKMsRCNWO0DAV69epY0bN9Lo0aOpQ4cO1LRpU6pTpw7VqlWLWrRoQf3796fFixdTeHg4PXnyhKKioqwI+4Wyvco6K8ughU/kDRAIBIIYyBlEGaDsoZFNX716RTt37qROnTpRoUKF6IcffqBvvv2WvlX23Xep6fvvv1cfv6NUqVLRN998Q6lTp6asWbNS+fLlaciQIXTo0CF6/vy5I8/6hrJpyry0RKN41QKBQGAR1miixY7tIYzQ0FBq1qwZZciYkUk5ffp0VLhgAapYtgzVq1WDmjdqSK2aNuGPDevUpioVK1BxLy/Kni0bEzdIPFPmzFSjRg2aM2cOXbt2jX+vBZ4oW6msnKYKEaIWCARCzprlVXbdyJhr166lvHnz2khWEXTZUqWoTcvm1KdrZxrQszsFKRtgMP3//bp3pa4d2lGzhvWplJ8fZcuahb1reNZFixalgQMH0smTJx3FrF8p26ipRf4kRC0QCL52goaWeZGRJcPCwqhAgQJMrIWUx9ymRXPq36MbEzA+xmY6aePfndu1odrVq1GB/Pk4PALCz5MnD/Xu3ZuJ+tOnT1ZE/VLZamXFlf1OSFogEHytBF1Y2WOdGd++fUv+/v4c0siniBQEGxRHYo6JrHt17kRNG9SnYkWKUNo0aZio4aEjsXju3DlHoY/HmlQvmyb7kzdNIBB8VeGNQWbvOVu2bJQ2bVpq1rBBgsjZiqwRImneqAEVLVyY0mgedcGCBVkZcvPmTUdSPSQT+yv7RsIeAoHgayHoP2tVgHZMnjzZRpr581HvLoEuI2czUffu0pma1K9HhQoU4IQiYtQlSpSghQsXskTPgerjmLLGyv5ViFogEKR0goYO+bZR6xwQEMByuXKlS8U55pwQou7ZuRMrQnLnysUkjTh17dq1afv27fTunWXhIj65QZPmiYZaIBCk2PBGZWXvdeaDXrly5cqcHKxTvZpLwxuxETWUH1UqlqcsmTOzB59ZfUQxDIpeHCg+HigbofUIEW9aIBCkOIIONDLe/fv3ydfXlwtPGtev6zaCNipE2vu3opK+PpQuXTom6ty5c9OAAQPo4sWLVolElCoeVVZNU6PImysQCFIMQY82st3169ft1YItmzRO9BCHI6Lu260LtWzciIoWLqRJ81JR4cKFOZGIx2hRQo7y8enK0og3LRAIUgpBTzSy3JUrVyh//vysrkgqgo6eSAykhnXrUIF8ee3l5D4+PjRz5kz29i1wSuu+90chaYFA4OkEPSmalu3GDbsH3UJ5sHEhaGM1ofH/QabPJ4SoewR2pDo1qtsTid99/z1VqlSJVq9eTS9fvjST9Gtl87QEqHjTAoHAYwl6hJHZHj16RKVKlbLFoOvFHIPWNc2tmzejWtWqUoWyZaiUny+VLVWSKpUvR3Vr1iD/Zk04+Yfy74SStZ5IrFapImXLmpXDHohTN2nShPbv30/v3783E/V5Zf7K/lOIWuBg/f9Wa337v1qy+XutBzr+/x9auwEpkBIk2QLtH62+WnmjVapU4VBC7RhUHCDLTm0CyNvLi0kylfJqv1U/YzR8DsUuObJnJ7/i3tSgTi3q0q6tUyXjjrz1jq0D+CDImCEDJxJRWNO9e3c6c+aMOZH4XtN5l1f2B9loX+06/71GurmUVdFa3U7RpgIFKzuLCJ9WEHVJ+z+Sz7u16UHdlJVVlkpvPSBrSeCOhdvSyGZowI++ztBBwwu2ItIByrp36sBd7UDCmRVJVvcrTl3r1qT+TRpQv8b1qU21ylTVx5vyZc9mqxZUhI2wBLrccdOlFs2pr+ZVx5eo4ZUHNG/Kh0QarXQcFYljx46l27dvWyURFyrLI2O4Uvy6/mdtek9WZbWVDdcacJ3VBkd8oPjhrUbeK5Q1VZZavGtBYi/m8kYdNNCnT58oELSfT/EoR+RYt2Z1Jtw82bLSjz070/k5U+naj7Po+qLZbFcXzqRzc6bQgXHDaW63jtRaEXbBXDk5dAKyzqBIXf1+CmjW1B7+SEjpOCSB+bVEImLUpUuXpkWLFtHTp0/Nm+wXbapLavGCUpSj8RetX0tjrb84vGJkkT9S4gAdvi4oGyjKIUFiLu6cmldhx8yZMz8jxFEgX75PvbsEfkHSIFS/4sXpm29TUasqFZmMrym7amHXFWnfUIR9ZcEMOjR+BI1v608Vvb0oHTxeJur0HLeG9jmhoY8eyquvWbUKh1Tw+OFVoyJx27Zt3ADKpJ0+pd0e/kM2l0euW1SQ/k1ZKWWDle3RCPmTMywLuSaqVXGQ3717l5Pkly9fZinnnTt3uOUAbpWxzN8EUbeV9gOCxFjo/6dd/ezYsWPHZ8SOs2TJ/KlzuzafzKTZp1sXKlywIBNsn0b1lMc8y5KcHZH1qZkTaW7XjlTFx5u72qVKlRp/i6pWrEDdO7aPP0lrRB3Ytg0nLDNlymjrZZ0pE1cknjhxwio+vV1ZaXcVuRg8vt9oCarfarHxP2te4J8N9geNiH6jX6W/xs1veM3wemTSBkvM1+ZlvokrGYNoHzx4wC1uMbYNPWeQt2jYsCFP//H29mYFU758+ThUVqxYMSpXrhwPrBg6dCj/DAjcQXtcrKUF2qEhJC1w2cL/ndbXwo6LFy9GoQ2o8kCjWjVt8gVBo4ikiFrIIOieDeow8caFoHW7ZifqSTStU1sqWagghyZg+fLm4ZakCY1P42Pbls3Jt7g3JypB1NB3jxs3ju7du2feXJgiM0dZdmdiigbi+GftdQTB/lVTAmCKuZ+ympqSpLsWWoGscbayZcrWa0mqrcoOaEN1D2i2Xzs8Vilbrm3+CZrqBgmrdsrqahNoCmqSwv/THsO/eDpJmEIXebSk3iYtRBUnLxmeMSb4KIeDxo8fTy1btqSSJUtSjhw5+Halj2iDYX3oQyX0tYh/4/P61/EzXl5eXNVqkYzWvekNEj4TuHoTDDGuMmM/jlrVqn42E2W/7t1YlYEQB5KBzpCzmagRrw6bPIaTi4hng/ShCilTsgT3oU6oLA+HCQi/gPKK9I2H54ZNa9HfAxn8PtpEczMB/1EjwKwa8dZX1lWrxFygbUyQ6knt9zzRkkqfKPHwWfPcMPDxjrJzGsmv0sg8UFMs5NaeU7KWjBleb4QK8ivrqWyXFoKLivXFUIT58OFDOnjwIE2YMIEaN27M1aesMtLI2DZH8zu+uWVWN6vcuXJFFS1cOKpUCb+oyhXKs1wU8tD6tWuxiqly+XJ8yOfNk4fDcfg9+B0YZoHDHn/PAhs1qZ6QtMAlm6KGMZmCuFznzp15QZf09fmoyC7KTHxQeIBMq/v50Pm5U+NN0jpR4+PmoQOofplSrPqA94KilCYN6iUoiWiMT1evXIlDKdhgGGo7aNAg+uWXX6xI74iWpUd/jx6ax7tDI8AH2rX6M3kGPmqHxUVNMjZL80bLal73vyelqsVAygjp5FPWS4snP44LKeOQRdhhw4YN1LNnT04OI6TFhKx5xT98/z2PbMPwiRK+PpynQBEWZKIogMIhrq+TIJPp6w4dFzHuDSSeM0d2u6ddt25dioiIsHpouCH9lxC0wBUbJIuyu8bVNXv2bF7calF/7NW502cj4WHhQtOMBVo0T246ojzga06GOSxj1MqbPjN7Mo1r04oK5MzBB0B65f2UL1OauiUgNm3XT6uP7Vq1JG+vovb+0xUrVqQtW7ZYtTX9mIgKgOSAd1q4IESL53ZU5q3FUH+bmN6fSZuMG0knLZwTJ1JGQRISecuXL6f27dtz2EEPY+kecob06ZmQcRPDMOP2Aa2YZK0qX53V4ONmhxyHrsFHrHrPnj1WKo/hMq5N4IrN8m/a1dgOVOZlVF6H8jw+KU8jWhwa/27bsgVvgozK1gb14ZhyQgla96Zh24YPpLqlS7D3gw2HeYaoWBzgov4euMpmzZLF3ta0a9eudOHChQQxHm4eSES9efOGnj17xrHuW7duUWRkJP/u48ePR2FaDWzfvn1RO3fupF27dtHu3bvZoDZBImr9+vW0adMm7oeN9yE4OJinqx85coRjn+iXgskzuF5DZYC/B9JyMDLMGbzSqi9Xal52US2m7hIP26C++EG7oazRQjNRcYkno5vh4sWLeRwbknj6fEs4Ejhw0aYW49TgIUNnrxNykAvaDVjlOOCF586Zkx8DhiHjfTLhuZaDkFCHIMHezBc9ORC/Uws/qlnDBl/EoXE1zJs7NxeqDG3RxK59dpVBGQK1x+DmjSkH+kOrTYgNCGLt07WLS/p7tPNvST7K+9GLXOAJYZoLYvDm2CZkeiBDEOOpU6dAsLRu3TpasGABxzsxqTwwMJCaN29OtWrVioIqAE2diijCwIBctEzNmjVrFA4DWHp1sMHrS6tuCOk0w/9BOrrh/9CL80Gpru34uZyKEJDsxO9Fwgsqgzp16lCjRo1YqdK3b1+OjeJxgegPHDhAp0+f5oMCh0YskjGr4p4ILcTTQAuJ/MEZwjGsr/9RVklLxl6JS2wehw5I+ccff+TiKTxvELFOyniNsmfLyjFixIw7tWnN4YoBLibkmNYQ5KHw1PGY8F7g8DThqD6mTSBICEnXMV7pX79+zRsfC69qxQqfrRZ8GUUQIM5aJXwTHIeOKTa9vF8PKlOkMB8GINPSJUpQ944dXELSKHLBFTh3rpy86UGKILuVK1fSsmXLaNSoUUy89evXp7Jly/KhlT17diZYkIWeNNLVAEZFADx/fA8SUvi96dOn42sxSBcxUXjwiIln0Ug7M5NwJv4IQsb3gJz1nwGJIz7Ptwr1Wtj+NpJf1n8fBIafg2oBhF6hQgWWjIHEEcJCohTDetF/JQ7E/UkLiWxW1kVZXk1h8QVZG0j5T1qyD0no41rSNFYp3KVLl7jICKoLMynj/YfOvaSfL/eKQesAV/R5SdBB36qlekzZ+DHikMTeMSk7uosXLUgoQWdUdsu4suAVYsN7exX9rDbBF4nCpg3qMQnkzpqFdo8e4rTcLq6G8EnwxFHUvFJ5WwJRER902PBeXLEp8Tu6tG/LI74QtsFG02PURtLD//H38T0g11w5c7A6BMNv4cUh3onkaY0qlalezRpMIBi669+sKZekIyzUIcCf46EdW/tzLFO3wLatoxkSWPieDjD1/XiuuLbjWo3fCY+xbo3q3DiqUrmy/LfxGCB/hFQRiSyQPQ6FH7Skq/EgSaWpZeDZI7EGMhwxYgR3Bzx+/DiHZ2Ig7SgtXrxXWT9lhbQwma7vTq0VAW0yTot3yPyfPrEcbsWKFdS6dWsOX5hJOac6ZEqX8OM1h4ZZxphwUrXDNa4fVLLi9cTBvXbtWvNTjND10QJBfAka3s4246rCZsVGUZs9ypakM3WWa9+Oe2vAU5zUvrXL4tCOilzOzp5MI/2bU07ldaK4BZ5Us4b1XbbJ4Imh+x4khLkQSsibl4oX8+IkJeKajerWoVZNGyuybMmkCmUI4tm4VkN6aG61GmRqueoqs/zdBo16r86dOKkKoofyABPUIR2DAqGET3EqWCA/v2/6LeBbgwQN/0fjKUzVQbgG+mHEyhHasegWaNSR79cab03QFCOfYpPEoXIPsXYohhDDNcaUo5NyferWoX2yImWr6locknj81apVo8ePo51LH7SeIOJFCxIUhx4YrfP9qVN8PYZn0LpFM/pSD92VvTZs8GYVy9Gl+dMTjaCNIY+f+nan4vnzccgDV3h4rAhVuMqbRpEMyLeXIl/j9dlMtsmNJKI/j25fkLr+mHur1wpeKDx6ePlVFHEjFo+cAkIrIEqjbhhEDgJFHBihEVRkWvTgjhMQ30fiE8UemOCujzXTQzIIFaD0H9PekwMpD4jje46v4aaDcBXCWchPmDBbGisJEkrS5YxxQngBiLvyAFl1nTYvUPwf07jhQRfOnYtCJo5yidwuLgnEPaOHUq2SttmJ2NiYYQjSSe7EmXwIPDpx4yDqGdiJ27gihILQCW4PObUDWg/34CMO7Ro1avD4scOHD3Py1GIEWTRvGbK4GTNmUPXq1fkQYEmcpr5AuAgHPW4oCDUlBSmbDzHjTQSPCTcmfMShHVPPGHj8eJ0CAgLMIaLTEuYQJJSgU2vtFO0bq1OnTlrBiq/lokacFBsOiTB0tUvMMIdZMx06aTT5V63EjZcQly5UoACHH4SkXeMxgrTRGwUdB6urW4pXkcLsIerxYV2iCC35sGHDuIIPh7pO1iAoFHHAW0aSkjsZIpb/3XdRGTNm+Kx+3+e6NatHIRTj7kSf8TnitoREH+LIOJjgwSOvAHUGwmgYDoFDBB8R9kLICzkCK4cF4Ri8PoXV80XDJQNQ3FRGCFqQEIL+nVYmbAfkWvCa8qjrL6R15oWO0ILelyOwdnW3kLNuCKkcnDCSBjRtSNkzZ+KQhy0u3UDINhFCJWiS1VERU/1aNTlOjzi2HjfWyRpSs5EjR7JCpFu3bpyExA2MFTJp0kTlzZ37Q5UK5d8qQvyofl+U20kZVYHqpoCEKySbvt7FWMuMUJk9mYrwjj50IlVqPvxh+lCKVFzlmpPj++b6ABw2WTQZJbTtJgySOLQgoXHoQOOKCg8P56QR1ADmBakvSpRQY9Gi6VHE9AluCXPA0ML06NRxrPCY2qktVx9iQ0GeBpUDvCMh2cTzPHHlR6wYHicORnuST60FEFQqjczw72JFi1LThvWj1CGPoqcod5MyvGQoYOD9wjOGEkfvTQ4DAWdIl44HTJQuXIjqlylJHWpWoyB1+KOydWK7AE5Qd65Tw7bO1PNCstXstCAEAi8bz33OnDlmgt4sU30ECSXpglrvBnscGl6RPgLLiqCRQERJdiZIjAb2cVuYA3Zs2ng6rAg6ZNJoWtizM/lpU17weKC8EJJOfLLGvxH/B1ljDBm8S8StcVD6KA8V0+H7dOviPk/ZUDEKeSPKsvPkzsXJO91DBiFjEpBvwfzc03xM65a0akAvHjCBAqlIdTu7poXSbhgMaqKV/XuykggHEpKsxueF2DVCQQgLDh482EzQZ7SCHSEbQbwJ+j+1/gz28mVcVXnCSvHiloTXE1WFeWxVhYOaN45zf2hX2HHlsYOgdZJeE9SbBwJgA2JDIqaoN8MRcw9ZYxwaQgjQe/dNAmLG30cYBlp5eO+pU9s8ZXjMINYafj40pEVjWj+oLx1XBzxuYkYCju0GiNBag7Kl+HeiaMr8OJDwxH7BvjEB/W4yC0ELEhrmmBCtLdeyZby4UZjBFXwWmwOeExZszUSqKnRkEQaC1kl645D+VKOEj42k06ShapUriSftTrJOIhUGiLmOuuXBWWCpIKotlWXNlJGq+RbnEMWOkYPo/Jwp7ESAkOMTjgOJY/4m4tTIv5gdAHTMA0GjAtWkbnmq9bYWshEkiKRrGgdrQg+NHhDplEeKjL5VmAPX2+/VpkBP571jhiZaVaGjEIeZpH8eFsSHhe5J165eVcgzhXru0HU3rFubKyh1Ysa8zCKKqLvXq00bB/ejs7On2OZluqjrIvqXf8tj4fJyKMVYG4CwDgi6R48eZg/6qVYiL0QjSBBBp9WaztvKxJ49szfwR1GIFUFDJ5otaxbuEzEjsJ1b4tC4moZNGfsFQeskjf7SGKuFuCP6WSBJJBK8lEPM+Ij8h3fRorbRaRoxF8+fl4a1bEqHJozkODJ7yi5uPTCkRRNOSKORfy+ta54eg4ZEDwSNVgkmPNaGJwjRCBJE0H/QMs529O/fX+/LYRnTxefwNVz7MMEb5JnYBB05bxoTsRVB22PSA/vYqg7VZipWtIjEo1MIOaOABNNOMHcSBzDizAVz5qBBzRpxwRQ85cS6xeH3YhYnPOiCam317tL5VxWHImt48lCzYOahCXe0joBCNIIEx6F7G1cWJlagPwLE+lajqPB/qCawWXzUog2fOi7R5XZo7u+InO0kPdlWzILNhNik0dsR8zxiRggBOneQIHcTVOsN6qEA9R6jYde1RCRmo2HUG0a+eRUpEm0iC6SH2CPw5NER0YTzUk0ocBVJ+2oN3BlXr17licfYFBhDZUXQyNyn5yb+6ViylJhhDl0DHRM5h04eQ+sG9dU86FRcutxXkoUeS85wDNDiNr1Weo61WLpIIZoe2I7OaYk/d+Q9zs+ZyklHHPpokGSWnLLEMFMmLoM3YbfWlExIRpBggsZJf9bYPB29hBHmQFtOq00E0T70pvBqIPBPTA8ane2CYwhtIP44r3sglS1axD4CqXmjhhKD9kBihocKvTH01d9pFX05s2ShrvVq0ZbhA/km5S7VENY0QijoPYOwCqoR9TUVxL1patp60xQubC71BmZKJaHAVQT9L9rgSzumT5/OnigqpXo6CBWgaRE8izqlStDJmRMTZZNcnDeN5yAaSTlYkXKI+tz+ccNpYc8u1LJyBXv5N0Iz0EOL1M7zyBktbeGl6g2b0I+7qvJeF/TszO/7kSljuajEXQSNWyEGSGTQJuCg/azx0MdjxbDaWrVq0atXr8wE3UYIWuDKOHRn4+rCTLwsynOBN9q2VQvLMAeqDVNrw2S3jxzEZOrq/hvG0Aa85WBNsQGda40Svqx7TcWJo9Tc5EYfkyWk51nkjN7ciDXDI+V+MNmyUr/G9WnX6CGcW8D7j0Ild/Z/QXwbj0Hv+2LsoIj8BpwX3DKDgoKs5hMWEXIWJFocGkNKy5Qpw5vFUftRlNbC20EZLTxZJAtdRdLwlPD7dG9579hh/DfQM6GoVpygV4yBmFE8gx69QnieZbjpYAwZmg5hrf3AXrM3Le7dld/7YINy5+ycKe4Lbyg7PWsSVSzmxesMFYP6rUwffQU5J25sFv2gMVXl/wlBC1xJ0Gg/etnYfhTTL+AhYDJHP6srqfIo4FmAJIe2bMpEimvohQRWF16YO43Cp9nIGUUoowJacKIma8aM9ooxXDkx/RtabfQ1jqlvr1jyNdx49EQgDvoudWvSjlGDv5BUhiov2t3hjXUD+/BjQoKyQe1a9vVlvD0WKFCA5yqaMEMa9gtcTdB/VLbduMowYZmvm7lyWbYftTWLKcIeBuLAxlDEqZmT6LKT+mh8PxKC+PkV/XvyZi2WLy/HIo3eMvpVIwmIa6YnTDwRczyVJDN7zt9xSAOj1PQcgzkZjCKly27Q2xsN6w/OAFqtGuWmWPfQ2cN5adq0Kb179y7agHJlNST+LEiMOPR46/aj6XlkklWYAwUEKAwpW7Qw7R4z9ItNdXrW5Fg9H8jo0NPj6NSx9FPfHqxzxYbV+/LCW86viBraa2PDdyE6zyZoDhOoWxHeZ7zfA5s1op2IOVsQNMJdV9wYez48YSQVyWNTKZnldRhcgSG9cBgs2oxC//ytkLMgMUi6pXGlPXjwgEqWLMleNDqGBZlIMcjUlwOVfFbeDzTK6KMBrxoaVoRAEKtGKAOyKXwNGub2NatS7qxZtWqx1Lx5fb29eRBqT/GWU2T8GYqbDNyFzqbaQChrSZ9uX6wjJIuvuMmDBkEjCY3QBpwTf0NPGnxEWAbknCdPHjpz5oyZoKdJeEOQmInC1/pK+/jxI/n7+9v10FYeNK6pIFI0V0JfjlCTJM7KOPGnDN8Lrxu9DtDsJrWWwUdJL7wWDA3oK95yiidpKDjQYyON1mMjf44cNLF9QLQ1A6nlJTfEoKF9xk2uRKECHFZDKAOThPTHi2ZJhQsWUHviW56E/vbtWyM54z8VhZwFiUXQ6B3wi3HFjRo1irWeRQsXsuxtwQUruXIxsaLrV1wIWifpZX17UK2SfvbmN0gWQVuNcIqEMb6+LnUYSowcA9ZCtkyZ+OBGEVKwtl7c0doW3vPogBbsPSO0hlJzo/eMwwTrFGqTn376yew9h0uTfkFiEvR/axIhO1asWKH1h87JPXitPCCMONIThcFxIOb940bQCP9m9nFC2AwF8+fnxJ94zF83Ubdu3oxnYqbSVB2DmzemQ9raiZgxIdHJGesXHfKQV0ECvLfBe9aLU1DA5evrS7dv3zYT9GBJDgoSk6B/r2yLccVhejNCGJmVR+NounH50qWZoNHuE9V9MXWc2zI8iPyrVFReSFrehPjdVSpW4DlyQsxiHDZr7c8SSl16BwmnnsuIdHExlNlwC4RDgtizsWUtPmL9s4ev1vrQoUPN5PxQWX4hZ0FiKzlmGVfd2bNnKWcu24w3eDeOOtuBbH0L5GcNa7ADckbyp0KxorwBYBjoiRl2omEWM6+pTm1aU4F8NpJGtejYNq349oWpOomh5kDzpW0jBvIgWaxlTEoxhvTwmOBIsOxUrdsTJ06YCXqVDIkVuIOgR0QbrHb3LhUvXpy+V4QKxYaVkqNx/bocpsirFjdmv1kpOSZ3aMNNZ/R+GdAyo12jELOYI5KGnE2ffwmV0NxundiLhnTT1VWDUBa1qFSe/xaqGtv5t4zmPWOt5syRnXs/o4ALCXQD3mmTiSS8IUh0gm5jXHlPnjyhsmXL8rUOM+CCrCZ9N7e1XcySMQMt6t3VrmOFJ31wwkjWt+o9M1AeC48bmXEhZ7HYSLpty+ZcKIK1gynu6wf3Y5LGWCvXec+zFfl35KZI6O1cVXnK5sdRvXIlvvWhLsCitSgGL/9VyFngDpKug0pvfeW9fPmSqlatyp5DdQcjsHAdhXA/bZofaErHNryBmJzHj+SYXkZN55pDedhIBAr5iDlD0uhJnkGb2N24fFnuyxKiedJXXJAYDJk0imV1SAyiIKq7IR/yq/ecg/dA+/btuR2vCV3Eexa4i6ArGofIQudZt25dltpVrlDe0uvt0akjqzywgYKUtwyChufcr3ED9krweVxVoWsWr1ksPlZFrT2E0dKlTcNJQ26kpHW4i5w3PUEdE7vUqcka/PTcR7xBtDWKf6OYRveeDx06ZCZn9K9JJ+QscBdBo1jljb76Pnz4EK15vxXBIlxRuGBBVnJ0rFWdQxxDWzbh8UTwnOGVoKGRkLNYvLxoZagk9SpcmEMdkGcu79/THkqDQ3Bq1iSnC1kQ2ljcqyuH5kDAWN/GPuJYr2gtgBALvOfAwEAr73mUeM8CdxJ0QWUv9NX36dMnatOmDRM0Wno6Ilk/H9tYoIblStOkDq25gT6Tc14hZzFX9e5oQVmzZGaSblSuzBeSTnRSRDsBtBGIrSxc1zyXLFzQNrE7d27LpDVujVjHOdUNET3STUBRVy4hZ4E7CbqA1nDcXu7dqlUrJujyZUpbEq3eNIkJOUd2yqcMmwhhj/b+rVIkOcPTsjIh08Ql6dpVq9AP33/PobPx7fwtGyvhc+jdcXLGRO79AsK+PH9GNNJGVWKb6lXsoY2mDet/EdqAY4GhsPCeu3XrZlZu6G1F/0UIWuBOgi7kyIMuXaKEw42Dvsw2ffP3vOghVWrVtEmKIGcQLzSx+BjUqwcN7d+XRg8ZRBNGDqfJY0bRxFEjaPyIYTRq8EAa0q+PfbaeELbrDS1mixa0JfRKFipIW4cPtJR1mgkbvTxA2mjMhbj1uLatuGQbaxaOh9V7hZAHnI58+fJZ6Z4fKCss4Q2Buwk6n7KnxpXYtWtXJmi/4t6WmwbSu4Z163B/AsiUILlrUKe2x5MzSBbPAcQ7b9oU2rRqBR3evZNOhoXQxVMRdPXcabp2/qz6eIaunD1NF04cp4iQQ7R368+0ctFCmjJ2FA3u21u8a1ePx2rciFUdSBpCJRQSC0GbWw2gpW1Brc0AWgx079j+C+8ZCW007YK8dNCgQTzAwoT5yn4n5CxwN0EXNnrQQO/evW0E7VPc4aZBQ3PI6OCRVCpX1mMJSSdTeMnzZ0ylPVs20/mIcLp1+SLdvXaZ7l2/wh91u3P1Epvxc/gefO7a+TN09OA+Jmt43ELUrnuPSvv6MMF658vLMyqD40DS+J6do4ZQDT/bz6J9QYChlajxYPYrXpzJ2cvLiyIjI83k/EiZl3jPgqQgaAy7fGlcjd27d4+RoHVDRWGl8uVsvZs9dOMPD+pPyxfOp+PKE7516YKdkHUidtbuaT977ng4rV++jEYOChKSdkUBS4tmlCmjbRzV4BaN4+xFd69fm296MBRMWf1uSO0Q/sDvnjJlCllgoXjPgqQiaG9jT2igX79+TNDeXkVTJLngOSEUsWTebDpxJJh+uRKZIFK2Mv33nToaSovnzKKBvXsKUSfwPfPzLsbKoYreXrRnzNAYOymCwGd0bs9tTBFX9lE/i97OZjkfNP0IeyAxWLFiRW51YBF7londgiQj6JJa43E7Ro4cyQRdpFBB6mPRE9rTbepY5X3t2Um3tTCGK4nZiqjhmSN0ooc9hHDj50U3rleXPWHomDHx3ZEXjc9vGNyPm3nZ1EU5LDszwlDSDc8ZXRY3bNhg5T1jxtVvhaAFSUXQFbTBl3aMHz+ePQpMkuhj6o/r6V7z6iWL6NLpk4lOzFZEDW992vixQtLxJOiu7dtx3gMeMUIXVgQNrxql4U3Kl7VL6lA6btWyAIMioD5C7Lljx47maSncO0xvKSoELUgqgq4Odd0XU1U0D7pvCvCgQYjwXvdv30q3EyGc4QxJXzx5nBbOnC6kG98wh1YghTAHiNiKoAc0bchTe+AZO0pg9+oSyOOt9MTguXPnrLznKaJ7FiQ1QddXFmXlQRdUV0RP96CxOacrr/Wk8l6TipjNJA2ZHuLfQrrOe9H1atVkaWfOLJlphaH8Ww9tzOnaUX0tC3vZGNuGEW1W3jMGwSJcgr7nP/74oxU531CWQ8hZkJTk/Cdlk8wrE9Mj4EE7mkvoSTZ/xjT2WpMDORtJGpK8xXOFpJ2evhLQijJlzMjVhaMCWthnYoKc0ZoULUpTcSfF7NQ+oJV1aINLyLMoJyQVtW7dmjs4WmCohDYESUXM/6QNu5yuNR8nYyVh37592YP2dIKGegLFJcmJnI0kfeXsKZo3farEpJ2pLOwSyJNX9JmYut4Zqo4GZUtrced0nFC0SgoaQxtFixalM2fOWJEzhNDphZwFSUXO32sje6KVS717947mzp3LjWLghRTy4BDH0nlz2EtNjuRsJOkLJ45xBaKQdNytbKlSTNBofLRr9BAm6V4N61KaH36wxZ3Ll7N8Pbm3R/Vq9tDGwoULrcgZ4b5e4j0Lkoqcsyrbb16VL168oCFDhlCGDBlswzszZaJGygvxvJhzN1o0ZyZdTebkbCTp8MMHaOTAAULScTBbm4HaTMTooIg49LRObXmCD9att/KKrQqn9PCI3gwJDcEchDZOKUst5CxICnLOrCzYvCIx5qpXr17sWWCRox8uJhx7YkJw7tTJdPnMSY8gZyNJ79i4nhszCQnHJQ7tz30z4DGjQ51X3jx848udK6dDvTP0/FCAILRRoEABioiIsCJnqJnaifcsSApyzqTsoHlFPnv2jJsjwSNJrU3ehj7U0xofgZynjBnFfTQ8iZx1uxl5nhbNniledBysNw+MKMB9YNKlScMfkTiEU+GoPS7aEiCsEUM5N2nOy/8IOQuSIua82yqsYfSc8ylPBJOVPZGc0YHuWPBBjyRn3Ys+E36ExgyVasO4eNGQyYFsQc4gXsSWHX1vt47t2fHgOZvVq9PDhw+tyBnJ8kbiPQvcTc7/q2ydeTWiagoxZ52cMaaqgweSM2xQn17c8tNTydlI0ts3rJNpNHGpKuzQjnX6aEOKqdwxqY3wdRB5lixZaOvWrY6855+V/buQs8CdBP0XZbPMhSiQ0k2fPp3LYEHOeXLn4riepxLD6qWLuK+GJ5OzUR89c9IE8aLjMLcQI6ugaXZEzjw2y7+lIubMrPro0qWL1YxBjvQpKyves8Cd5IwS1T7Gid061q1bxxOL9YRgmxaeOX0bJDZz4njWE3u692wk6ZC9u7hviBBx7J50TOsWxF0CfaQVORcsWJBOnTrlyHterOwPQs4Cd4Y2aponpQBhYWFUGNOS1aJFB69mDRvEm5z1DRKzJR45jxg4wKPjzo4M3e8WzpohXnQCybtVk8b2W+LYsWMpKirKipzvySgrgbvJGT0ELnwxkviXXzhJAnKOKbESF48FvXWRfMFkFQzb7NgmgHWmUIC0a9WS/40rKL4HulQUvIBw8PNBBgJPyAb8ee2qFEXMRi/66KH9PO9QyDaeSg+1Pr2KFOHEYKlSpejWrVuOvOeJyn4j5CxwF0H/l7L1X6So373jUVbwJpD9LluqZJzKuHUiRYks4n0g9VJ+vlxui34H6GkATSosY4YM7LGg2AXeOYoC8D0YcV+oYAHy9famCmXLUB31O5o3asiKkZ6BneJ0XTV7z7MnT0z2lYIJMcTUf5wtXnR8D+9GdetQmjRp2BYvXuyInK8ryy7kLHAXOf8zRgqa24cCK1asYNJMzSXcBah7xw5xIkSQaLVKFalA/nxMvCB3eODwTPC70FlML53F8Nh02uggXQJltNTaR3wNGwfVinnz5KYSPj5M/BjcyVVgMZA1CGvYgH4UrjzMlErOuhd9ZP9eiUXHw3oEdvysHIgorNGaNWtyIZYDBEloQ+DO0EYxrcl4NJw9ezbKW3mvIFY0KG/dolms5Ixx9xXLleUMeDqNfLmYBZORCxZk/TTiejNnzqT58+fT8uXLadGiRVSnjm3at07SMdl3331vJ278H5Kp/HnzUuXy5Zis+3Tt8sXjBEGvWbY4xRKzuXhl9pRJ4kU75z1/Uje0F2o9ReE2t379ekfkfFLZd0LOAneGNraZV+HLly+j/P39P4Oc4bVC4B+XAa8g6Do1qnH/Xf9mTXimG8gZ6g9cGRHP1g1z3E6ePEnt27dnLz0u5OyYtG1eNrz1YkWL8kBPlOmCqEFUY4YOpvMRx1K092wfQHv9Cuu7RRcdd+mduhm+zZUz52t4z40aNeJiLAt8VNZWvGeBO73nQG3hRevMNW/evHeKmKNAej7FMDizs1OxvIG9enABCzxvEDTi2Ddu3KCbN2+y3b59m44ePcqeM4c8NG/YFcalvMpz9ytenBOReDybVq34KrxnPcyBviITRg4XLzruDf0/w3uGoxBDUcoBZf9PyFngLnLOouyyRWjjVcGCBd/Be4beOT6Vgvj+KhUrMPkWKVyYgoODmZRBzsiMq79BTZo0sScfE8NA1Dlz5KCuHdvTxZMRX4X3bCTptT8tEYKOY4+OIoUKcX6kXr16jrxnDB6sJ96zwF0EjYnD08yr8P37968DAgLu66GNujWrx+uqDLmSPpYegzV1zxkGT3rQoEGJQsh6IhIfOU6d+jvKkzs3LV04/6sj6OPBB0VyFwdHAlWDGTPaEtkOxlgBGN39r0LOAnd5z97KHpkW4ecNGzZcSZs27RsQm1eRwiyTi8+i79SmNWXOnIkTf/PmzeOYsx7a2LJlC+XKlculYQ144lmzZqVKlSpxDLFixYrcQwGf13uGbFi1guOzXwtJ37h4jmZOGi9edBz7ROdWBzludhbAPvER71ngLoL+o7Ll5lX4+PHjX3x9fa+jRy48ioBmTePlPeNnkCCEhA7JwZ07d9rDG9euXaM2bdqwh+tKz7lWrVq0f/9+boMK7fbTp09p7969/Hndsy5Zwo+OHjrw1ZA0vGgU5QhBx7xWa1SpzOtDrX26f/++FUFPkindAnd6z2WUPTfH2MaMGROhFup7EFq50qXivbHhlTRtUJ/JE03OQ0NDmaBhBw4coHz58rnMe4Z3DM0qwib2DKehNBeHQu3ate2edMd2bVmG9rUQ9IkjwTS0f984ldsHmczqe1IiQdesWoUJ2sfHx4qgL2k90YVABG4haDR3WWlehVeuXLmQI0eOW6l5snE2CmzbOt4bEpu7Ub06TMLo3xEeHs6JQYQ50A0vvl6yTrJGcs+UKRN76Doxm41T7+pQ0Js8IeyxbsVPdP8r8aIR5pg+YZydjHDoImyFtpsoJoJuvFXTxixLxKHapH5dblKPf6NqEzehgOZNqb1/Sy7P79Gpo72S1FXl90kd4sBa/V6tqfz589Ply1/kzMdKaEPgTu+5uEUzpOddunQ5oryITyA95VFEJWTDYdGjmRJ+V968eaMpOJAwdCa8AVJF0u+bb76xm54EhBUrVox/d0wEjay83ksE1qxxIyaulK6FhmE6+fSJ46lhndpcQFS8mBcX9UCdg8MNRRkIRXF58w8/cM4AlibND/w5vdgI5fgoPsJ4qKLq0MUYqMoVylODOrWodfNm3D+lr6Y79ySyxmNFARY/x4wZ+TA3YaskBwXuImjE0eaaV+C5c+ci1OK8DTLMmyf35+6dOkQltCERPLP0atEjcbdjxw72nuGdICYcV4LG4zESs9n+8Y9/UKFChZj4HRE0DDFpJA51ZQekd3u2/pwiY9G6UiV0/14aO3I41apRnXIpUgXpGsvmbeb8TQb5iW9wYBqUMiA39E/B4NX6tWoyWQ/Q1oGnNPHPrt2wMJ3ehFfKyokXLXAHQedUdsfsPbdv3z4E3rPaxFH1atb4lNCNhZ/HJsWm1VUcd+7cofPnz1O5cuXiRNDY+GbP2crw+9GnOiYPGoeDn5+fXXONjyOHDE5xBI3nczo8jAYP6EeFCxW0J0ddEe/H7yiKydc9e1K3bt1YL1y6dGnOJ9h6tdhCUHg/0OiqUvlyPMyhvwcQNTz/YkWL8HpCVSsGU5iwRNnvhKAFiR3eCDKvPEWaJ9VV9xfbbMG8H9EwxhWLvo82oBMki+GyiEErT53KlCkTp+KU2Lxn3f7+979TyZIluWTccmCc8p5Hjx4drc8HSAueJbrapSTPedeWTVS9alV7vN7VOnN4yi1btuQKUKhxIEk7fPgwH5BBQUF8W/rO0NgKnQrLlylNXdu384hEIV6z4sWL20NmBjxQll8IWgj0N1oS709aIYlLrlXa7/k/ZcfN17cePXoc0bznz8p7fusqbwe/B14UyLBEiRI8leLChQvsQceFPPBzcSFoPdSBjTVjxgw6duwYKzquXLnCoRXEvOHhGb1I/FsdRhSyf0+K8KLxHKDxRh9j/XaC11iPubtab16lShU6dOgQ30xAZvioFx8hbo3vQ4tYKIEQ70Y/Fu6CmIwJun1AK14niMdv3LjRqkP/aAlzfJ2k/G/KSisbrGypsu3Kdilbq2y4svJaQ6N4LQ7D36mBQkHjilNe7aWcOXPexKbLlTPHsx6dOrxx5aKHAkBvJbpw4UKOFaO8Oy4hDmcIGqYTEdQaUI5A3ocEmCOCQvLrp0UL6f6Nqx5Pzru3buYGUbrCBSSDLoSI91euXJkLMFzZ7wS/C0lXqHOM5fu4IUHSiNe8UIH81DOwI/XqHMjqj7j0EE/qMAeSn7jx+fv7P/n06dM7cwcEZd8KQX895Pw7LfmATnKvyTHQA+Cg1gfgT84uEENy0FzD+nHq1KnHNd3zp2qVKz1UpPrZpT0OugRS4YIFedGjKdKlS5eob9++cSZoeMYwhDFiI2idfPTrfWxkhO8ZNijIoz1ohDXOHQ+nmtWr8evFFZP583PMH8T5+vVrLtw5ceIEv+6ZM2d2KUkHBARQZGQkkzNIGp70ypUr+e8gpITm90G9PEPVAeVR7RrV9EP+qXpedyw62TUUL/rr8Jr/R9kYbSpwXPFG2Xy9F21cF4n2vWmVXYsW23j16kHJkiWvIiufOVOmp8rLeeLqjTRAK6OFfAveLLxo9DrQr8ExJaS8vLy4ZzR005DSxUTSOACcViMoQgto2YJ+uRLp0QQ9athQ+2uGGLCeMLXosUJz5sxxGUnr6o0pU6bYCRofL168yN413hOENvp6SBUj1ip04WhPoNbGx2nTpkVaDLBYLsnClE/OuCatgejALqN4/pyviz/99BNNmDCBxo0bx14QSpcfPnxoHlq5X69sim2hGP5mE/Ni27Nnz2VFlC9Tf/ddVCk/35tqkb5PjIWP/tDcKUwRIrL+a9as4cb97OVq9v33332RjIInpgM6avTugDdtRc7OEo6ubqhSqaLHTvaG5x9++CAVUweZHm9u1aoVvX371lLRopN0//79XepFI5QSEhJiD3Xg47Bhw+yT31ly5yG6aIQ5iqvXE2uqYsWKN9Rraa4XuCVVhSmboL9R9rOh9wUtWLCAqlWrZq9006/1WCRoPo+kGsgaV1UDEKf+exwJ+l+08fDRxA2BgYFX8TdA0gHNmt5OrE3EU5KbNuZCB2hw27Zty5rkH5QXnc/bl/IrS58xE6XWYsUweHlQB9jvlh8/snrgb3/7m2Xc2RlSgfeeJ08efq1L+PnR+ROe2cQflZBTxo+zq1PwWmBSTUx6cCAiIiJaoyrzeLH4eNJDhw6NFuZYtWoVr13E+ZGH8BSCxuOsX7uWbUpPhgzP1Gt1w9wnXZm/hDlSJjkjGbhAf6ehaGjYsCEvBhAyEjvQmSJDDsKGt5k9e3b79b1FixYsbTJgirLfx7RQtL+bSllktHnx9+49KlSo0EOW1uXJc7tP184vEnvxo+oMzwOZcjy/pn2G0LQjkTQ19CL1W7qJqrZqT1lz5WaPOnXqVEjU0NWrVzHZhQ4ePMiNbFIZSDw+ZILni9e4c+fOtjCK+vepo6FOE3RyCItcv3CW6tWpbY/n4yOkbrERNAgUXi/WlaMKTWdeW7ymWKtQ6YCk4UHj5odDAF/nOLQHETQSmtDvq9fi0+jRoy9ZDLNYE9u+E3geOWMoay/9zUZFXdWqVXlT4DrfuHFj2rBhA3sgKEsGKT169IiOHz9Oo0aN4nJpfC+y8iAtDegqXj2m01z7WiV4zMYVtnnz5jtq87xTG/Fj9cqVrrk6OWg1UggZfRQDYENnzJSZ+i1eT4uvPKcfIx/TostPaf65+zTi50PUoEcQ5chfkD1q72LF+MDKmTOnS67l+NsgsVmzZvHvy58/n0d2t8PjDdm3h/Lly2t/XfDcoDGPrewdSguoOqzCRfEJG+H7cOiuXbvWLrs7cuSIPYyFSeyeVPqNXiWYxIPXQN1eb79+/fqZRZgjoxB0yiLoPMpu6/FmXNexAJDUAVmAkB0BGwsxWHgp2DzInON3aDjkaASPIf48wpyN7tKly0P8/fTp0z3rEOB/1x0bCH8DDZigi4WXVrxiNZp44DQtuvSUFl58xLbo0hNaqAh71LZQathzIOUu7GVTJ7igNSmHNEqU4EMPYSVMFYcW+siBfR5H0JAGLlkwj29d5ufZo0cPzls4KtrBARUX2aIzJI3XdsSIEXaCxnpFhSE+j6nrQR7WmwNeP0JHGTJkeBkeHm5Wc3xW1kzCHCnLe56ov7tIBCIOCq8DsWWLslJLoHoL13NsCPychg+OpD/a5/6saap/LYl68OC9j4/PWxBfwfz5b/ft1uWVWwsC/Fuh3wdvXr/qdWjszqPRSBr2oyJqeNYgcP9hE6iAT0lbL4l4VseBaBAuwmuPisOmTZsy8Xt7edHpo0c8LgaNA2Vgvz6WBT94ndB+ddmyZSyBU+83D+dFEhpzIUHqMXnP5hh/XBUx7dq1sycJd+/eTTly5OCvQcXjaQSNxCYSnOqQ+jxmzJi7GikbsVj6Q6ccgv5OjwEjfAEhPxY/dKnIqjsDndzRV0JvEKSN4vmjA4JOh5bIxt+xd+/eD8oz+IzwRo0qla8ndnjDagN0CGhFBeBhqY1dwKcE9Vm0nhZceKhI+cmXRK1sSvB5ajtmOhX0LWVTfDgR7tCv4JMnT2ZybtasGRMbZH+jhg2h2x4os7t16QJ35HNEoPq4MmiicWtAlSUOqLiWzzsrX8Tfa9CgAYff4EVjentarQtefIc+JHWYo6SvDz//KlWqPH/16pW5aOWCFK2kHIKurnm6XIaMsAbic9CLOguENurXr88LB2XNes5PWQ4HBF3eHH8ePXr0J2wotXmetQ9odScpNo/upfgV92ayzZQtOzXqNYgmHz7H3jS852hEjTi1IupJh85S7U49Ka0i17hevdH/efz48ZAVMonolXbwQG9cPO9x3jMe76XTJ6hCubLcWc6ZHtowZwjaWAAUG0HD8UBuBR60XoyUVb32gW3beBxB4/GiJzZuI2q/flD79p1F8VgFIeiUoXu2x4Bx7QS5Qq/64cMHig+gI8bCqVChAicSNbQxhjkMf7tntFX19i1I6jMeQ97cue+4Q70R0yZApSHGDWXOlJFJpFCJMtRh4hxWd8BzRvLQSNb43NzTd6hcw+axxqX1YQEgZxRT6MoFyP2GBA1gFYQnyuvwmCNCg6lokcLxKt+OS4dAY/VmXAkajgM8aDRQKl++PP8d6N/RNMsTp6ygBSm68qnnFjVx4sSPFltxhMShPZ+gUXW0Xn9HQRZY/NCNxheIKSJhiOvjrl328PIyY0zMEPuOVt4NmV6hQoWisOjKlSp1Sy3Ej8lhQ7Rt2ZwLBFBx+L2ywiXLULP+I2jw2l0swwMpL7z4mMl69ombVLGJf4wEjes9xhehdSQkffCYQTZ58+ShaRPHc4jAUyd8I/4cdnA/5eexYd/zDcHZZGls5AyVB2SNCAPFlaADAwM5vLFkyRLWQOPncPh68pisUiX8+KCpWbNmFMKTJuyVRv6eT9D/rixUf0dBzNgA8OgSAlSD4fegYkvvuW8sXDHorg8bfw6jodLbwgPvm9Svdze5bB48Dnha6jEpr6sgEzU2fYbMWShfMV8qUaMu1WzXlWp37EG+VWrGGuLA4QVpnk7MaRVh165Zg7ZuWMvE7Knk/KvEbjflUSSKmxT04kjIOatddtS6FT1TTp8+zbcz5Dzi8rvxdVS/otdK3bp17eGNjq0DPJagB2hzNbEWUUQWFhZm3oYILWYTgvZsgoYE7rT+jg4YMICJFT0mEgKEObDJEFPVSntxvBc1EfR35v4bKCPH5lHX/BeBbVs/Tm6bRw97YBZeCZ/iapOjb0RqSoUCCs3iEtrAc9TDGSjnnjN9KkWePpFiWose3LVDHUA5mKDRqwSyTWenpJtHiWFd4vA2jnxCGC62EWV4vTE6a+PGjZwXweGIz6EPtKcPk+3WsT26PPLzxwFkwidpnuT5BA2v1p4NhMeLjQDtc0IALS+SjcjOQ0KloZWJoAsYmzFBzte6dWvtqp/7gfJYXyfnzYFMOnTTKL0t6eeLmLk2Qy+dod9xansXN715D8Y7lS9bhrp3DqQ1y5dR5KkILov2ZK/ZTNCH9+yi3FqlHppPbd++ncMS8S3V1pOJULusX7/eXtSCw79NmzZ2gsZhqR+QadPZ3gccmmXLlqXVq1ezDBTfmzNH9gQNHU5OVqZkCT7IatSoQRZhjqlC0J5N0P+rhR/sHiwIeuLEiQkiaMT60O0NVy+U2OohbkNyEFZFV48A6OVRsWJFXmylS/g9Ti7x59iIWt/kPTp1oEljRtGan5bSjCmTaNzIETSofz8aOnAAjRgyiKZNmkArly6mg7t3MCnrBR0phZiNScLT4UfIB0lPRYYoW4ciCIe/cWpMfPXiKDBB0QmIulevXrZxVurvoHdKzgKFOP7fbtxMlka2GTWV8hb1praKxNHBDiSPsFIDdaimBHLWwxx4XSFThArLhGBl/yEE7bkE/d/oT6O/m7gmIc6HDZAQvHr1ijcEkmEoCtCwUW+FqFmA8WeuX7/OA1axierWqB4V5GHlt6MGB3FRyYOb15h4YfAm9X8bP5fSSPmLXiDKJo4Zzck4rIF+/frxQY1QR0JHXdnnGGryvCw5c1OFxi2p8/RFNH5vBJfkQ10DQ6l+z9lLycfX1/7zmKKS3JvzOycH/XWgrMXN94GVxFWQ/KV1f9aaFHkpO2PQILMHDTVHQoDYoF5wgR4eerGhfppr1t/4M6gkQ1gEG7pF40Ye5+FsXLk8RZOus170zcjzfIPA+4nY8ZAhQ7gDIPTI8SVpNKkCQWfJkYtK12nExUGjtobQvDN3bZLHS0+iadPnn7/P+nWd2IsX86IegR1ThPdsdA7Q1xqhQRyApuKyzxKH9gxShsTte2W1tbLuPcquKHtq7MOsJwmnTp2aIIL+/PkzS8iwaJYuXWpX0WmPQX9M0eIoW7ZssZWYK68L89c8ZRNhg0weM5KLM1K6Z+wsSWPobd+ePTiskCZNWurUqRNt2rSJlRjOxKPhLUMZU6xcZWoxaAwN33yQ5p7+5QtS/rVnylOaFXGDpZBoFauTM5JqKYmcdS8a/URw6CGsaKjgtUcuhaCTt6fso2yGRsgfHZGqnqRDDBgFKwkl6A4dOjDZz507195eWlkuw2NbYPwZTDPRm6hDhO8pG2lg7560f/tWIWeHJH2WPWkcvEiaooAJuQ7MftQVFbGFNFBu32XGYpoRftVWIGRBynqhED4O3bCPytZrwnFpxGfLlCxJPTp1THHkrBN025YtKIM6wHBTwSBiE/ZoPCDEmIyIGRrjalrc93lcSBUZYLTOhLezd+/eBBE0GthD/woPetGiRfqnX+pSO82jX2mW2OFwyJc3D0858RTv+cfZM/k6L4Qcc7hjxuSJlD+frS0tilegR0ZLWyhfHBK0Imdozfv/9LO99esXpKy1g1144SE3tmrYI4iy5cmnDoNvKVvWLNxOFBr2lEjOuqFVLlRE2D8IU5pwUxspJwSZDMgZTYkqKtuqzQiMBgzpRLkrYoG4aq5YsYJbWyJOjP+jBwcKKM6fP58ggob8qV69epzMgbxJ7yaprIyhgnGj8WcGDx7Mmxflt56QxLElBgfGq6H+10jSsB2bN1C92rU4lAUyyZQpc6wEnV59vdvsZbbQhZb8434oyltGQlAfqFCrQ3dWcUDRgUkpvsW9qb1/yxRNzNGqCv18ef9gGpA+VszQl6OMEHTSEvM/a+GDRZqnSkb5GsT9I0eO5NgflBLYFLj66bPi9Eki+vQJQw+NeOHJkyesPTWpOBBeqao93t9rh4gdkExhgSFW2M8DBnli429dt0bI2UmNNGL1s6ZOZi04bmuxTUjhYbO58lCVlu3If9hEaj1qCjULGkn1u/Wj8o1aUP7ifpQuQ0b2mNOnS0feXkWpReOG1Ecd8l8LOUPxVLdmDd6/RYoUoRs3zJOwqLMQdNKFM/5TewOivSvo2oW+zJC7gZD1Ulm8ifg/5t5hGjWKSQoUKMAEDS3l7NmzKaFATw38Tuig0UJTH9ysda/TPejNxqb/0MviMZbw9fEI73mWurIjCSYE7bw3DaI+e/wozZ81gxo3qM89SH7QyueNhT3GuYSpU9mqNFNzFeY3bChCSZvmB8qTKxdVUIQf0Lxpig9nOHIW2rRszjFoSBstQpTzJFGYNOScQ+u3bC/4wLQKkCz67GJhI1GnN+dBwxhUdiHEgeKBO3fuYP4fXblyhb1sCN0x1SKhwMQKED4OABStaEDIxVd73H8wetB6UhEEjcqo5E7Owwf0o/BD+5MtOd++HEk3Lp6jq+oAuXLuNH+8EXmeP5+ciBq68OvqcR7es5NmT5tCge3bcem7V9EiXImYJUtmXkcgHTgVcCAKFSxIJUv4kZ9PcaqmvhcDf1EkpBPV10TMRuuuXoNcOXPyAWdo9avjgDROci85/0YLF1w0ao9RUovuaPA69GQMpnMgDgyijOt0lIQCKhAsFIRUEPfWoy1aeTce/2+VrTV60F27dvUIgmbN86rkqXlGMu7CqQg6fiSEwg4fpNBDB+yG/+Pz504cZ1JMbqEPkDX+ffnsKToZFsoVl9s3baBNa1bR+pXLacv6NbR3+1Y6FnyQKxWnjhvz1ZOy2XFAeAd7CHJGOD3GOjBd4ipIfHJG/LatMnug+P79+5xkQ6EH3iBcddDTGVedN2/ekLuBeDfCKd27dzd++r6yzAbvf6GRoOHd47GXLVUy2W46Dm1MmkBXlVeanLxnTPG+ePoEHQ05TCEH98dqYYrkzkYco5uXLiTbhKKjKkzd9m3bQkG9egg5G8IcmEyvTVkxzgXVFVTFhKDdo9Log2pq/ZVHjBeeqp7wQ5IP3eQMnqvb0a1bNyZoU0XiRb3lqGaTjV/ElAsQNBoPJVdyHjkoiI6HHEpW5IyRWGcjwtlLjgs5G+1YaDCHPzwxlo0QzuwpkzwioeyuRCGGySKsCTUW8kDG2c76IFlB4pEz4raDNNmMbWT2oUPcuBzEhjgdPFb0tEhKwBvWi1QMw2OB3bpgXrMhZq87Oas4UJCya/PGZOc5wxN2lpije9OHOKzgicnGkL27aXDf3kLQeqKwRXMu/smcOTOFhISYt+ZwSRQmbql2N6O2GUk9lHZye868eXkQpkn/mGTAdGaLrnjzTN3sOhi/iIIWHitVID/1ToZjiFYvWUS3L19MViQVeeZkvDznL0j68EFOJnoaSeP9WDp/jnjReuOkdm15EAFyULhFm7BCJn0nnlqjptY3g/ThrlBlcGFHkSI8iUTvkZscABUJHht69aKqUAMmt/zN8JwqG9UnKFGFLhZz1pJTzwRs/nnTpiS7uDPix+Ghwdakq5F26P69dGTfbgrbu4uOKG/zyP49FHpgX7Tv0S085DCHDTzNiz57LIzGDB0sJK0MFbh589gqCi2mIgVrFcZCrIkgpbugv8oY24N+Bjo579+/3y2kGxkZycSLq1NsA2XxPZBFQWZnaN6CE6Sr4XlFa9iPMUYYX4RQTXv/5NEsCZt+0uiRdO740WQnqYNaw9Ib3rOTTmzZQGfXLqcLyxdR5LIFdGnpfLbInxbS+ZVL6PSG1XR8+xYmbOPPngwP47CJp5H0jo3rKKiXqDlQgetVpDBzQ58+fczb8rKyb4WgXUvQmBlov6s8ffqUWwriDUChybZt29zmFeNERtgCJNqzZ08uGXcEVC9C7oeEBebGGXBaa3P6T9rHy/oXMHkFtwJcz5o1bJDkBK0nBZOj3hkkGhEWGo1cj+7eQWfWraRLS+bR1YUz6eqCGerjDNu/jaZ9/sqPs+ji8h/p5M/r7USNcMmVc56XNIRsELcc8aJ/LfkGTxhur9GalQlc5z130jvQQdcIVQRID0kA9NFwZ1gDhNywYUOu+MICKFeuHI+2cgSI5XHVQlMcg+QHDzjQ0Glvj7F/B2YY4meqV66UpASNjT6kX2+WcrmcnOGhmu1qpNOx12NaeAMhixOKZO3E7JTZCPzCisUUvmsbBavfd+7kcY9MGJ4IPcwH6tdM0kapHSqIX76M1vXhnfTkcC05Z9NahDIQykAjIxA0FA+m09EtQI8NJCP1+De6kaEa0RGhI8SBrDIaMRmAxv3/oz3HaI2n0dQdv9dH/VxSbjToa7esW+2y676tau4aPbx9kx7fvU1P7t+lpw/u0bOH9/nfj+7cpge3bvw6NDaWv3vr0gWb5vnAXg5XwBt2npyje9UIgRzb/jOdOR7usSXk2zes+6q10ZDa1alRneW2qCR+8OCBWWrXVAjaNQT9W62Hs50Y4YkixNC4cWP+f1IC8WLorbEQJk2a5PD7xo4dy4Rbv359oxeNAHZ97Xk21xaObSbWxo1cls6Jwg5JkyjEBl+/YhmTYPwJI5IJ49GdW/TiyWN69+Y1ffzwQd2CPlnceqL4c58/faIP79/Rm5cvmLhB2DbvPdIyQXg0+BCd3LSWriaUnA3edKQi6Yuhh9Tf8Mz+IqikXDR75lfrRYOgG9evy2FCCy00aTUUIrVzAUEXM1YKon8GQgsYmInRUMkBa9euZTJF1zr0/7ACenw48KLXaodQbrQPMXrd6LaH54qOZO4maJDzup+WMjnHN7Rx99oVenLvDr19/cpcbuvc0INPH+ntq5f0VHnYds9aj7kqIorYvYMuL57jInL+1ZO+vmV9rB58cvaikdCdMGLYV0nS2C/oTcJOTo4cxoHNOiYJQbumlNve5f7WrVtUqlQp9lYx1DW5yOnQZMnPz4+b2aA5kiOggTi8aEzQMFQ33tPUKX9BvY293d3799SiRQv+/vJlStMAN8acUYiyfvmyBJHzo19uMTG78j3C73r/9g0Ttf64rl84S+fXrdASfi4m6DXL6M6l887F1K86H0dPTJI+rA6vIf36fHUkDYJu16oFt3rImCmT1b5covXxEbJNAEEX1TKuDBR7gJzhqRo6wyU5ILVDvw8kJBCXdgQ0/0frUcjuTJLALtrzHWb8JG4LiLOjhSQ6dA1wS0KwD/d2vnX5YrzIGT/z/NEDDlMkZoUmPGrEscP37abT82fQNVeSs2anf5xNV63mK2pe9V30yLh5jR7cvsEH0uO7v3AMHYbHhq/dtXv8SUPcyB1sWPHTV9l2tFObAMqs9hpqCrZu3WpeRj9rDqCQbTzJGafbdOOV39vbm6/8S5YsoeSGoKAg7rkRUxwa13w040f8HKXoho5627TFgpmJL+xizcuX7WGOpg3qJ+om06eiYKZgfBOCILKXTx+77WbzQd0yBvbtTYu6d6JL86e5lJwvzZtG4zu2oQO7tmthFfWaqOeHePjTB/fp9Ytn7M1/QjxdvY9R6r3F87bZZ/7cp48f6MO7txxLf/HkERP4vRvXDITtHi8at4wFM6d9VV40VxO2b0vZsmbl/bN+/Xrz8tmv3VqFcONJ0OnBy0bvGR5qjRo1kjwxaAV00ANBDxs2LMbvQ88QSANBvCi0MXS3y65VNx0wDq9FsyVdzZFY46+wcaeNG0PHgw/GX0rnZnI2dv7rXLMqRUwbS1dcGOY4NG44VS/pRzs2b6QHyhNGLP2N8to/ffqYoMf78cN7Re7P+ffdu37VbSR9PiKcJo8e+dWQNG6b3Tt2oJw5snPbBNxGTTimDfgQwo2ntK6DMcaL2DNOwlWrVlFyBDxiEPSoUaNi/D7oMdFxD6EazEA0yH78tefdNVp38QMHuJd1+vTpowKaN/3kSi8am3VQn17008J5FHkqIkHJwJfKQ6QkyAlMmjyZ8mfPRqv6daezsya5hJwvzp1Co1o1pTy5c1HowQP04e1blx88+H3wrp8/fsihEHeQNAqNvhZ99AC9cX+OHI4I+oLebkHgPEGjcGO7/kqClCGXQW/Xx48fJztyxuQVDKiEpzt71qxYv3/mzJl8G4BM0NDUaZH23DNgUpZ99MqbN7Zkofr+Ej7FP/d1webSN+jkMSNp/46tTiUDjb2J8X+Murp68Txdu3qVY+zojRIWFkbnzp3jikgkO43A80XJu/nz8QX+Vtas2aiajzdtG9qfzsycSFcSGNrYqn5P8Xx5yMfXVzkHdxN9/XxUrwXi9ontUeM93rv1Z+569zWQNPpx5Mubh50hi/F1qNz9Rgg6fgSdT5fWgfxAUCC0WXEgv6QAZh6yhC5tWtq2ZUus34++1ZD+oPMexm1pOKHs/2nPP1rz6F27dnFYBINAWzZpFK9YNDYkQiQDe/egKWNHcc+Gy2dOxkrM+jgmEDNimeGHD9Da5ctozIhh1K51AFWtXIl8fXw4+Zk7d24exYRhCfh30aJF+RDat2+f/bkguYtwFW5FrjocO3TsyJuwSnEvWtm3G52aMSFe4Y5IRc7B44dTq0q2CjRM43DX5B1cohDTRvFOYicNN69e+VUUsfTqEkj51R7De2nqxw6gMU4aIej4hTe66a/imTNneLODAAwx22SFDRs2sN4ShHQ5MjLW73/x4oW9Pwc01Ib+AHm0548+AbeNXmf79u15oRUpVEh5BoGxkrFOyDBsRnQ5Wzx3Nh3avcPejS4mctandVw4eZx+XreahgQNoJrVq1P+fPk45JJHvSelS5Vi9crAgQO5nH358uW0efNmLrLBrQebonnz5vz62L3Fjx9ZK67rovHcjhw5Yp564RTgrXNFJ16f3LloaPNGdHDsMLo0f3qc1R0X5k6lkAkjqGe9WpROvZeQZ22Jw2HraiC5iITiXZPe29VFLCsXL/wKPOhA9qCxb0ztfnV5a0YhaOcJGgMdd+mv4pw5czh0gMb3SVHSHRsQU4auGcqM9u3a0ds4Tm/B1BTErFHSrecEldXVXoN/VjYyWkbj2DH2uBHqqVerpr1jl9FAyiDjYQP60cSRw2nu1Mm0ZtliOrRrB11URAvvCaQbEzHfV19Hdd7ebVtoUP++VEaRMDzifOpv16lZkwYH9adVSxdTyL49dONSZKzvyQeuGvwc7XDCc5k+fTqTOjzqpUuXcjgkIcBIM0xlB0mn+eEHquTtRdM6tKYjk0bRZUXUjogZnjZi1wfGDKVudWtSBnVLwYbG/Eo81iRBVBQrPxIrNq0rO5bMm/PVtBydPHmy+VW+o4UThXidJOgCuvYZcUp4YAjyoyFScgPICWEXVAeiNeiGX73hWAG9NBYOYteG6eGDDbeItMrOGiV6w4cP56s8vNdp48fSTwvm0cJZ07lR+9plS2jbhrU8Ffr00VD2km9dumifaReXUAYaD/28bg21at6Me53ky5eXWjZrSvNnzaAjB/Zxj2Q9Bo2Pr549jdNzRZgALVqnTZvGPUsQBsGtCAoM5BTwOroiCQdPum3btvxegKjTp01LlYoVpUnt/Onw+OEcnwYZn5s9me30jAl0bMoY2jCwNzUtX4bSKs8Z7wmKjhCGSmq8f/OG7t+6nmgkjTWSksvBeyqCRqIX/DF//vwvIpPK0glBOx/esKsYbty4QYULF+Z2ohcuXEhW5IxEF672uO4z0TZoQPed8AIPHz7MRIIxXRh0q2ElaZMeNGuFfWr8m2XKlFF/LxX16dGdPWJds6wTsU7Gzigy8L2YDt2ja2fKkSM7lVQENXr4MArdv4dJWydk88/By4vtADtx4gRPlUGICu8jQiJou4rYO8IbSIK6Ms6LCk2EVGoqbx8HJ4g6Xdo0VNWnGM3s1JYOKk85dMIItv1jhtCU9v7kkz8fH3wIOSERffTo0eSTgAZJJ6InfeXsKVo0Z2aK1EF37dCOsmfLxrfOtV86T7ckBu08QWPW4EZjcgyx3Vq1atGrV6+SFUEPGjSIQy84nYt7e9MBdcV2pnoOvTny58/Pniri7BrCdW2mZtBFR1tZiO2CeLJnz0YbV6+0qykSOpGkbYA/5VKPZdTQIUzWOtk73NzKNq1fR2PGjPkiPAFvGAcqGqWDlFFghO87e/ZstAEHuCEtXLiQIiIiXP7+oF84ihPQWEsn6izqQGxWoSxN7RBAk5VX3ahsKcqUPh19q8gZAx8Qp0xoqCUxgJL5xFJ46J704jmzUhxBd27XhrJkzuyoUOWGsu+FoJ0jaJxo9kmvqMpDbBdVeskN69at40QSykjnzZ5NL54+dernUWyDknWQB4pXzNcuij5t5abRQ2zdujW/LvXq1I6TEiMuSaPRw4bSmuVL4+x9ozF87Zo1OI6O0Iseonj06BGHMlCIg6QpYn/ooWIVwkDYBt0AHTWYcgUwMAEee/ny5dmTSp36O/aoEc4AaWdWN6CuXbtyeMRdRTZ4D511OBBOupNIwxLwfkMuueLHBSmmJNxY6o09hlF4JkDKmloI2jmCLkvapG5ce9u1a8fhA6gDkhtwNcecQXjRXQID6YHyvJzp2IZNiqpIeOCGoZZPdCWHKezThgwTzHEFh2cKWd+SBfNc4kUjVOJsWGT4oIH8+JG8RDMaGEILuBX079+fS9WTQ0MrvC94LEOHDuWGVghlYNPWrl2bPStTM/dEyvv9+jpg+s/KlSudem1QSo5+2YmpkcZBjfayaJbl6XFpnuzdsjlLUyFRhV7enLJQ9n9C0M7FnzsZs/2VK1fmDQUZVnIE9L14fLgenzh2jPscxzkBpK730AjDE4aiQf+0sorGRaO9Ln9SNo20ftE4vPSeHs2aNOaNlRSd0k4dDaVyZctw/BYKCoRscOigEVRyUtxwc6W3b1npgZwBT0xXHj5CK/BkE9IKNS5AWAdxcT2UhTAK8ivR7tvq//DykEx97UAJhMrDezeuJup7ipzDrs0bacTAAR5N0iDolk1s7UZz5crFNyQTQkkGxzpN0NONxR8gPmx6i2bbyQK4mqMEHd4YFBxI6MQVIFl44CBZhAQMaGJB0LD/VbZb/yZ43fAEfRUxnk2iQa7oUTFh9CgOHeAmAe/ZVQUoriZokN6ECRP4NYOhoyB0ziDoxPby8ftRso8DwVEFJfTjWO9oLo/XES0DMHDYLPVDabg73tujB/fR5DGjPJak0bC/Ud06/F7jdUWYzQTEFaVZkhMEjW5uP+uvHhJKkGOBABHXTI6AZ6RXOU6fMoVeO6Gbxabt3LkzE/TUqdGmXXU0Lxr6tbvfYmMCFfHvQmpDHw85RPfcTNA4ENat+In8fH0oq/JKQdLwVCzaOiaLEAfGkSHZrKs14EUj0YsCGXdUC8JrrlevHvdhQQEPZlga5JV844D3jCIfhIcw5xKhI8zTQ5kyujnieaDZ0v0b7undgSIlFDdBW+9pRA0PumbVKvx+47V8+mWOaDNJu1GnCBrXjRD91YP3ABkakjtI9CRXYKo3SHb0iBFOJQqx2VAdiJ/FlHAD+jsgaLw+h41xTFzf8ubJQ0cO7I1RceH6a3AkzZ42hXIrQq5TswatX7mcqlSqxF40FBsoRElOABHCW86cOQsnB1Ft+J0iaEgWEZv+4ERoKr7AQYCGPQEBAezR4TCD5BAH7RvTzQuHN5LICBVBCYM2Aki4grghW3yEtqVueL/1uDTaAowa7FlNlkDQGHSBNWmqNbCXIpCtIEwIOI4E/Vdl9uoAbCjIY7CJkmN7UR3oYgeSHaK8MWcIGl6brsZARZ0B8/WrlylZiIzzFaOKhOetFShAx4IPunXDQvGBPrvoxXH22FF6ePMa7dy8kQoXKsQbokKFCtw4KTkAIQXozP39/Vm1UTxfXprQpiVly5RR3UDS0bJly5ggEzPMgcN49erVnEvBvxFvRqESinayZcvGtzDo4q3i9vr3o6K2YsWKrCfvEtiJ9m7fYi/Jd8uk8CPBNG/6VI/xpvEYixfz4vXYo0cPq7dlDMnIK6cIGo2C7IPD0JQf1xMMZE2OHez0aylvfLUIxo0ZQy+d8PSNHjQ2n1EgomnB/ZT9zhCDzqupPBggFlzTvYoWoZNhIYkeg8bvRyXhsEFBnGjr16snFznoBIGPyxctZC01Qj4o+DA0gkqyEBRiuNCOI5OP0EafhnXowJghVKuELxM2hvii3Dyxk5rQvRsKkuwSQDw2EC+UL/369Ysx34J9AMlgJXVbQU+UPspL5PBWHCpFXfX+7/p5I43X5hwmZ6LmTnZ58nBRlymEqCNQCNo5gv4PKMjs9w/lYYCgEYNOrgSNays2Czb+j/Pn02sn5Vq4voKgISe0SK490ZKmWQwSRPs9DaQOIvRW19+TYaGJukF5cyrPGb05smTJrD72481q/pv4/7yZ07l6SydpXMmTkpyhs4beHI+nZMEC9POQvlxFiGKVDFqJPiRvSCImlSQQyWaQCBKEqCwFaRva0H75/Q8e0JSJE6iYlxf5+hSnuTOm0bULZ93mTSM2vfanJfbe0smNqBHeCGzbmotUEAZEAtbsWymrIeTsHEGjB7R9UB9KM1mlEL0UOlkBHiISOfAod23f7pSKA0BCTdflwouCMsNCk4upMp21E9+uB8PQXHjuJdA34mjiETQqBiG9GjN8GD/PoQODmKxj+nsg6Zw5c7CHipg0nqf72nbawho4PFEaj5hvKnXTyJwhPVcPhowfTofHDaO9owbbvWh0FoSHaxGndKvSBDI8KHvQnAoJZEfeNMeo792hsIP7qVtgJ84F+Ldo7rZchP7eo+cLuuIlN6K2SewaMTnjZoJD2gTEIvMJQTtH0L9FaFV/BRGTA3mhICOpr8qOAEJFHBgkeUFtro9OJptACBPGj+ewAMgWcj1oo3fv3m0mC/zih7oOGkAXPHjfFcqXo1PhYYnqQU+bOF6RRhbq27OHpedsZSigKVggPz8v9L6GxC2xcwkgLsSTQc6I23bp0oXzGN+p96hDjSp0cOxQJmcYiHpBtw6UI3Mm/vqIESM405/U+m148gjvoQcNbo87duz44nDD83ysCFrXLa9W3myZ0qXYm0anQSOJuoOozxwL4wIXhD5AjnpnxaQk6FrVqtpDpBYqMBDKP4SgnddB25u2QlaEKx9Ia8+ePcmOnOGloXMaSLJj+/b0SHn58bkiP31wj3Zs3sAFJxnVdRu/D54qmsXj5Hf0OxGvxPdWV97fibDQRNmA8Maw4XGAdO7Ynq6eP+PU5JXNa1dTqZIleKPgIEO8F2XtiUGC+J24fYCc0QcEYSNbaXdq9pS3DxvAzfh1gtatS+3qrOiAp4WrsDsKV+ICvPc4rPXDzaiHxlBaTA7XB8+ikvREaDAnbdHpcPL4sfZOhu5S9sAunT7BE1vmT59Kw4P621viJgVZl/D1YecANxKL2xu0oH8QgnaeoNvoryA2CnSreJEterkmOQ4ePMg6bRwgy5cujXMf6GhusfKSoWkFmSGGiCRbDXXy42qG541qN4zHstBw8nBaEHTNGjUoLPgge1KuJueDu3dQMa+i1KBuHTp/4pj63GWnf0fYwX3Usnkz1mwjnADCQXc7tPNMqLyNh7AqYobXCWJGrgLyQ8S+WeusrLJvcdo4qA8FMyErD3rsr4bPbR0eROWLF+PHBm8L+uTEVnXE+fBW7zsKVqD0ANHo1YdoyvXg9o0vXmusIQxWyKle45FDB/MoM3dr4/E48HcR/kD727nTpvC0eF394Q7C7hHYkQ8qNMFCPx8LjJYEYfxIuji4WX8V0YQHJISG+EkZH7RK6qDogCVl5cvT5YsXnepkp5PLs4f3vxgtFam8kFlTJ3MBiO55NmzYkMLDw6ORBrwqvDZVKleiQ/v20JVzZ1y60S6eiqC6tWvxOKvQ/fGPbeLnrpw7TZPGjVEHTkF+TrB8+fKx/AkHHYgorl4rXgN4RFgPOMThWYKY0Z8EQxDgCeuvW906tWnrmlUUtnENhSyeT8FzplHwzEk2mzuNQpb9SGFbNnLj+rzaaCS8r3or1ORA0jiAIKlEyAN5inBuKfDesuQb7xvIcfyokUzSyAW4Sx/vyKvG48FEcQyNWPfTUkXYk2n88KE0tH/faKRtHDoRVzP/HMgZ8xYD27ahDOnTc4jUOG5NF1ApayDkHD+CRlzI3vhZ73WBzWNRS58kwDUafTD0hjvoZPcmHt7z21cvLcca6V7IseBD1KNrF4794iCA/hVNx/UuaGPHjmWCrla1Ch3cu5tOHQuz94Z2hSEZCG939bIlPGXFFZt1345t1CbAX3mEWZkMv9U8ahxAqJbDIYSEMDxihJDgYcNAxnrvaHwN7wHi2UiiIQEJokc4DOEMeE0IEXXu1JEO7N5J509GqNfmKB0/EszzFI8e2MdlzNCOnzh6hM6pr188dYLGjxnN5d/4HdAlY7wa/m5yIGkAxT+4GXh5edHa1ascxpl/JekRNG7k8CRpAeBoTeuPDR0YT4WFUPCenbR9wzpas3QxtzudPWUSTR03miaOGk7jhg3h5CN6gowI6s8fMbYNhlj3lLGjadbkCTywYvmP82njquW0Z8tmOnb4IEtBcUhjDBoqSM3+lbKcQtDxTxTaW9dhE6JhEpdS/9pQKMkAvSwKUxCCwAJo7e9Pdxy00ozRK1Kk8/D2zVg9T1sCaClVKFeW/16aNGn5qouS4AULFtjKWMuWoX3KOzmiFubV82ddEtrYqq6mUAYM7NfXpaSP34049ir1nJo3bcJeHggRBxA8XiSEUdqMAxCTalD2jIQpCjxCQ0O52RG6z6F3CVQOkM9B34zXAWsE70tFdaOZPX0aRRwJ4Su/3qkPBTb4P24aeAxol2oMC52NOEb9+/bh7md4TDg0EAdOTiSNEAcmDKEX+JTxY/nxOyJpPGckdJOanGM6sI0DJvB4Qd4YxYX+1JdOn1Se9zE6p7zvc8ePskWqgxRxbujv8X34fvPAilvqNWnaqCH9/e//4DF5FvFndF77TyHo+MehWxvVCtCHYvOBqN2hh8ahYCxcwNUbGmWM3MIVE54zCAHJuVMREfTJyYQXft9TJ9pGIuyBQhTIqXCbAJlBetixY0cmJPTi2LJxPYUeOkAnw48kiFCxyC+rxY/QRsUK5dWmCHe5B3b3mhZCURtt/eqV1LNbVypZwo+fG15X3Ar0QQi4ocCrRVk0QhfwjNNpBIrv0b8PJF1JvTdjRo6gg3t28e92Nv4KskOytXeP7qyN5inhymNFCAZee3JIHAL3796hrmotoP/J8MED46yq8SS7ayBxR+bIAUA4rkD+/Gqffu+oTfF0iT8njKSzwlk1VmDhWgcyQkFBYgJEjMw5tLvwVNFMB1KtkiVL2pNckG01bNCAjoWFcZLP2bjzi8eP4uV5wgNcNG8OS6m+1WKsMGzUxQsXsAcdemg/k1N8NwZCGZg/CA9txZJFLukzHdMm/EUZPNoQtakWzZ9HfXr24CEAXkWLcgIWAxHweoOEYXi+eB9AyChxr6oObYSBliycT6EH91Ok8rpuJKD1KryvU+qQGzIwyD7KDH0zcFtB3sGdWm5dcgfHAH2s0TwMw2Sh+kFz/YH9+tgqOnv3VN5kyiPpeK1ftV6Rv+EWCMpxQZ8ViwKVukLOCSNodJhaHS3lOno0e0voNZyYWlo0aDJ6cnZTfxtE4VO8OI0fO5auXrpEHxy0jYyJnF8+fZKgjQSixvBWDHXFgQVvHotxxLChdDTkMIUokjoafMh+tY9PYrCS8pxxRXT39RhjtyLPnKTjR0Jo745ttGbFcpo/eyZNGj+Ohg8ZTEOVtzhu9CiaOW0KLV+ymHZu/ZmOhR5mUjaHKxI6uOD8yeM0ecI4PgRA0vCoUZaPpu/uqDjE7wch44qOQ+pvf/sbDRgwgF4/f8ZTVfSeKFBqoFquvyLpa05IIFOq4XBuotYu9iz63FiohDCtSQbFuiDM0Ug77exeNBrCg4wwwy6xgNgu1AXw0kopr7l0qVJUvlw5CvD3pzmzZtHJ48fpmTognA1r2Mj5sUs2EKsizp7iJB48KBwmCBGsWLqEvWiQdIS6qkMH66z3AQ8doQRXzTqML0GCrEG6VxTpXFLP9dKZU3T57Gl77BhfByG7Mj5uNvytteqQQBIW6w5EDdkjCloQm04MosbvQ99izEaEakNXvBRVXvz2LZvpwc3rXzSuGjVsCK+D/n16pchwhzP74tDunZQnT252phzctvHJ3wlBu0bNccr4yqL3BDxGhB8Sq1PagwcPOL6LK/SWTZvo8oULLKG7d/s2PX/6lN7HQ3qFUUXPHz9y6cbRK8gWzpll9/IwuPbH+XPtJH36+FGnCAzfi3LhWjWqizdmCHmEHTpA/fr05gQmXmduUOXlxYVCKKBCWCyhem4oVE6dOsXKHD8/P17n+Fvwnps1bkT7d25zrNhQj5E9aUXSUC8g9v41vncIz40bNYIPNHAEyvzNW1FZK4k/u86L7mNO3jVo0ICvL4gPJ8YcORA0NgiutDu3baN3auO8f/eOE4bx8ZbgaSNmmJheA1frlSjBGxrTZ9BEBwSNpCEkZs4QNHo8/7xujdub/yd3g44bCc0WzZpy0YguEcS/oTpB0RCqEOE4oKwYhIt4tXnN6IU1kEpC/gV1CuSFTZs2pdy5c9uTn2mUBwjlzoLZM1nREON0dXjSipTRwAr5CFQRfm3vD1cxnjlJVStXYn5Aj3aLpC5GqmQScnYdSafVaubtgNQKIQhcYaDucHVmHbpa6I3RrObQgQMJ+l2YH2crx038q93hPbt4cbKuOHt2Gj1iOJM0vGmEB+LTX0HMIjZ94jitXLqE/Fu2VOswL3u6IFQkbXGoIwSCxksoMx84cCAPYpg7dy7r10HEyKVAs41ENBLPIHj771DvHfIfKDyaOWUSjzGLaxtRnsp94Sx1DezI7/+yHxckWYFKUiUH169aTpkyZeTX0EFriFUkE1Rc7kX3Nkru4IFgwSNGjMUNTawrgT4ReIOx0c4jax7POOLrF8/p/s1rbo2/HVUec51aNfmKh+vu4IFBdHj/Xk4aurLK8Gu324qoL6ibydaN62nooIFUo3o1nmqDNQmS1RPLIF28F7oChYto1NfxeaOUEDJCVI126tCeVi1bwlpfEI6zByUnedXjatKwAQ9O2LNty1dD0jg8O7ZDX5xv+EZjMYEJnlwzCW+4nqT/ToYxWACqydDLAYsfRIqxQK4CZsVh49StU4eexkMtghJchDSSwgvFZjxxJISz2Nj4OGj69OpJB/ftofDQw/FSdojFTAooDEJBzJYN62j65EnUvUtnql+3DieXixQuzP0gUPADHTcaTuXPn49zBZAHtvZvRaOHD6N1K5fTibAQzincv3ElwSofHNRoUFW9alUu8kjpNyI85+B9u1n7jHVvGn6hA3q7H4ScE8eLrqzsmbkXBspxQaZI2KCYIKHAUE+9sftERdRRToRP8L2vXzyjB7euJ/lixdU4oFVLeyl6186BtH/3TpavJdfKspSQTLx24RxdPH2SW78eUSS5b+d22vHzJtquDB93btlMh/bsouOhwVxaflNL5rl6GgqSZRvUdR9VmgP69EpUpUtyIegRgwexwwYucNBDG8UpMn8wEcu/RxlDHQCytEgagqQhSdq0aVO8Y9L4OTQfAqnhuno8PDzO4Yx3b17T47u/sD41uSxY6JkD1ZUZsXropdu1aU17FWFEHA1laZaQauJ710ZiNJc1u8OrHTygH5P0FiR9U2ioA6/jKbWmS/j5Mg+gsMwimY8+rSWFnBOXpDGvcINVb4JmzZrx6YnKM7QWfOrE4FadnKGZxM/De+7Qvj29NPTedUDNXEWIbnR3k+Hix8KFVrp3j24cG4WOt0XzZrRr2xYuB7/p5jaUYu5//9FEv2zp0hzyup5Cw1u4LUydMI7XN1QwERERVpt1l7J/E4JO/FBHegg5rKRxyIzrlXXwqtFU500cxk+BzNGEKac26BQlxtt+3qwI+rkjl5nVGc8ePrBs95jcNik25sihtkIG9EZuWL++en6buPPdLSHpFK9sgBoEo8f2bt+a4rxorG9MlMchBO+5a9euVoMgPmu9fSQ56CaSzmVOGuo9CyBlQtJQn0jSqFEjbnYfHBzMnjbi1jA0QsJJi4pEDAQAsYOcEdpYMHcORYSH0ZXIizy1whjKeK8I/+mD+8memK26mkHfjOsubhpo8L95wzo6rRb3LRc3+RdLbtf/IzSgT+9EHyqcVKG8KeNt3jMcLJThWwAy3e+FnN1L0hmV7bCKB6MaC/0LIF36+9//zoSEf4O4S5QowVasWDEOZ+j6U3z08/WlebNnUYRa0OGhwXQ0JJhePH9Onz9/ojcvX9Dje78ky1CGM7Z4/lw+hKDZRee3datXcrWheNIpPx6e4hKD6rA5cSTYHnvGDdrBGLVx4j0nDUmjFHyesndWZbM7d+7kZimorNM9ZHjWui4Vpy6I29fXh3r37EFbNm6gsOBDXNihl0pfPHva1rOZPY/IFOFRrVyyiAe54vXAkNGVPy21kbR40mIetpbRahV7GYVrJ06csCJnTIotJOScdET9F2Wd0CXU6t3BRA5MxYC6Aw3e0Q0MnjTe1CaNGnHfih1bf9badB5gUjYaCjxupDDFwz2WYK2gYl5eTNLozrd44XyeOCKJQzFP0j2jGOfbb1PxdHsH6q1VMhg26Un6N8r8lO01dr9zhJEjR/KVqH7dulxlZ0XMRjt34niKXOA7N2/kDnjob42CivlzZtHJ8DCR4Ikl/0pOddvr1rmTrUGYcjDQ6dICUAhUlfBG8gl5/FXL1h7W3hxL4CqEqq5sWbPS0h8X2sMZjiwletE6SR/YuZ0qlCvHCx1VWDOmTqETopMWS+bKlJ/XreaBEghTQgTgAPtkrFXyJOr/UlYGzrKmf7ykCdXtYQ90woMX3aFd2xjJOSV70cbxQNWq2GY+Qkc6cfxY7iV9Q0haLJlq+xvUq8sDNNBzA6osq44L0nfDM8j6T1ovj6bKXunvHqZAo88uvEYoGY7EEuZgL/ri+RRL0pjQonfCg7pl1PBhdCw0OMU+ZzHPXatzZ0yjdGnTcoIf7V0d4LBW2CZk6CFk/a/K7O/mixcvqE6dOkxIaG4TWxwadiYiPEUv/DD1HNGo39YJLzMNChpA4SGHxZMWSzZr9HjIISrp58e3X4wfg1rLqsuvshbiPXueN13dGJteu3Ytl0AXLFiANqxZHStJhx0+mKK7wWEDRIQepkYN6kfrhBcWfJBHTAlJiCVlaAOOAoYDw4FAv3YHsjrSxAL/LeTseSSNWvwtxhLvmjVr2rxo9cbHxYs+efRIiu4MBpJG/4ZWLZpz8Q7CQBj1hMMJ8/mELMSSSrWx9McF9uEGmNfoAHDAaon37LledCVjLNrmRafjWPTalStiVXSEHtrPE6RT+lXywsnj1KFtG86SY0pIrx7d+fljaKsQhpg7DZ7zgd07qWKF8hzaQGIQvXccYKMWzhTS81CS/rOyNcZYNBorcQe7OCo6EJdN6TI07ikdEU4tmzeze9J9e/eikAP7KPLMSSEOMbfY5XOnOUHfrUtndhbgQe/atcth3zNlpcV79nwvGm+ivVXdli1b2EvE1IvlSxfH6kVzwvB4eIrfHAjlHNyzi4ekYnOApPv37cPP/8KpiBTfBF4saUMa59Ut7qhyhmZOm8I1C8iLDB061FG/Db0h/++EnD2fpP+obLn+rmK6MvpJ4/qEKSTBykuMjaAhy8OU55S+Uc5GHKPd27dR0yaN2ZNG4nBw0AB+DfC120LSYi42JOJRLAVHCcl7H5/ivDdr1KjBE48c4IJM605ZXnQxTM3S3100VoKuMkeOHHGqLoRhfFRKbjB0V9nF0yc4ebpr21ZqyOqO7yhz5sw0eKCNpNFk6bY0WRJzgd26ZPOaoRrC2tq3awf3LodqI2/evNwy2AHQLK2lhDZSFkljhNYs4xDali1b8knduFFDOrh3d5zi0edPRqRogkZS0JYcPcBNperVrcNXTZD08KFD+Gu2xv9C0mLxDGeoW9ilM6fo2JFg+77CLRaJaXShhBQWQ2AtxljpWKzlloTcUhhJ51F2W3+XDx06xB50pkwZadaMaXHyotGeNCVrhK+cP2OXHyKsg0ks9erUZpLOmjUrjRs9ir8O+aF0whNzlpjhAKCtgFHiin+PHT2SsignAN5z586deRiHA5zWesOL95wCCRoTfofai/c/fqTevXuzF121SmXas3N73LTR4WEpNmF21UDQTNLq0Nq6eSPVqFaNNw+mWEydNIG/JyIsRKoOxeIQyrjASiArYoZNmTiBcufOxcqqqlWr8mBoB0Civ6aQc8om6bTKzunv+Llz53g6OCZhjxg2NE5eNBbVpRQoPUOI49LZU18mSNVrsmn9Wtal8piwvHlp7qwZ/DrgmipVh2JWiiAk/86dOEbhoYe/3EPKdm/fSgMH9LfPBvX29qZjx445nPOsNUP7rZBzyk8Ytlf2SX/nJ0+ezFd4b+9i9POGdXHyorHoUuIVH0oNSxWLIul1q1ZQ6VIl+caBTPuWTRtsJB0anKJL4sViPtSNST/cwJD4w+0qJmcHOZ9mTZqwY8StbwsUiEnvDGySZkhfD0njjd6vv/P37t2jihUr8hW+S2CnOCULU2IzJRw4KMpxKDVUG+6nxYuoXNkyVL5cWR5Cqx9mKC64fE6qDpMDYTpr8fGOsVauXzjHMWUQMsJ+WDtxcW5gh/bt4dwG9lyFChVo//79MZHzSWVZJbTxdXnR1Ywl4KtXr6Z06dJRnjy5acWyJXEKdRxJYf0qcB2NS3gHOumdW3+2bC7lzqpDd5BRrGSlEZYjgyTRyiDXRGwWRHfLZPgcYvto/coW+ashnITbipVhLUKrf9nCELrCe4O2BWa7eOoEq5NAtGbDmoAjgkItmx3lWDKS5ToZQ4HhrGFI8+6dO2jRokV069atmMgZSf1SQs5fH0mjeGWJsXilibpy4fqOxkEYjRUXTwCLNSXogrGB43IoGZM7jr6GjW0joshoZGRFRDeNRHTRSSI6+6XpRAQ99xfGRHSchzF8aceYgKDz/sKOHVUe4hFWrpgNBRYRR0JYI/+FKRKCV+nIcOsA0R01GXTB+iDjMJPx59VrzF/Tfl43+8/g9+D3GywMhs/jManHdkyzcIMdDztCEcoTtrKTeG0ijrOdOn6M/4+Pp/HaKZI/f+Y0XTx3li5fvECXIy9qdoGuXLpIN65eoZvXr9HNa1fphrJbN67T86dPY5LR6bijrLaQ89frReczyu727NnDtf9VKlei/bt3xjnUgTJoj+5/oEgNpPBFRSX+Hw/viEMeIKHQ6ERkNPvnmFQO2MklmmkHgeXXDBZm8fth8NLCQ0MMFswGYjp+1EBGR3+1E4qMT4GIThhMI6Yzyss8d/oUk5HZLpw7Q5cunLcRlGaXNLtyKZKuK5K6wQR1hQnrumYgq1+UB3nnts1+Mdi9O7/Qg/v36OH9+8ru8b91e/zwIT198ljZE80e2+35s6f08sULevnyhe2jwV4rR+TtmzeW9u7dW/rw/r2lffz4gT59+sQG9dPHDx/4I/6P4a0g2zgQrjO4pd1yhZy/cpIOMo7GOnz4MB3cvy/mWBqT0K+EBJK5HlOSDJI8Zy2ePXQt7fqVL+ye9vHK+bPKcwq1kdeRkF8JTH1OJ7ET4cqDPAaPKZwJC0R1VnmjNs/pFF2A93QWHtQZilS/z0ZUBrJSntRVRVLsSSmSMhoI6vbNG0xOd3+5zQZiun/3DtuDe3fp4YP79EgZSOnJo0d2e/r4ET17+oRePH+myOe5+virMRm9fkVv3rz+wtD0/f37d9Zk9OFXIjLbZ2VRBjIym8AlgFojVFlJIWchadg3ysKjDTdTngGI5qjB4zqmk5dGXLATuPopjwsfL6vvf/jLTWW3otkjZY/v/kJP7t35wp4+uEfPHt5X9sBg9+n5o4f0QnlCL5+a7Qm9VmT0WpGR2d68eknvFCG9e/3aYOr/ipDewzN69+5LUyQFzwleFZOZ+hn949u3No/q/bt3duKC1/RJ95o0z4m9J92EqATxB/JBh5R1U/YPIWeB0Yuup+y1maRBVExWb2z2BoSniAuk9StxaVdARV7RyMpEXGRlAsHXiyjNnmoSOkw/+nchZoEVSWPQ7ArZM4JEvrp/cmDvNQfhlcFea4bp9I+UPXBgyKFcVXZZ2RWTXdJKo8MNdkyzcM1j3aFsu2Y7NNupTSJaoSXSdVtqsHnKJikbZ7Dxmo1S1ldZd4P10Az/bqOssbJGygrrfTWEmAUxedFFIIkWHnGph/RRG+hptvcaCT13YI+0DP5tzX4x2C2NfFANetZg+v8jtAnPB5QdNNk+zVtbo9lak/2kbI7WZ3iGZjM1m6YRT5DBBhoMV/PWygI0a60ZyKiVdkurZrLqmlVQ5qPMS+u6qJu3ti5zKsuiaYF1y6Z9TK8slbJvTZZKC9/9j7L/NNl/aR//VVMz/cFk+Nzvlf2L1h7ByoRQBW4l6d8o66mRR0KJ6bMDe6/NUHttYS+VPVZ238LQFPe6sosWdkET8gdrxGQ2ENU2ZessCGmN5g3pBGS2CRoR9TVZP2V9lHXUpik3t7DGGgmVN1gFzcpp5FNAWX7to9FyKcugLJ3J0mul+iCf/3Vgf9VmUf7Fwv5sIJ7fWthvhHgEguRL0n/RSAfXt8kaQemmX99GauTUxWSdlXXQiKmOpt80Wi2Dp+RtsmKapwRiymxh6N71nbK/K/ubhemk9K8W9hfNK/qtRkxmE1ISCAQeFe4QwhIIBAKBQCAQCAQCgUAgEAgEAoFAIBAIBAKBQCAQCAQCgUAgEAgEAoFAIBAIBAKBQCAQCAQCgUAgEAgEAoFAIBAIBAKBQCAQCAQCgUAgEAgEAoFAIBAIBAKBQCAQCAQCgUAgEAgEAoFAIBAIBAKBQCAQCAQCgUAgEAgEAoFAIBAIBAKBQCAQCAQCgUAgEAgEAoFAIBAIBAKBQCAQCAQCgUAgEAgEAoFAIBAIBAKBQCAQCAQCgUAgEAgEAoFAIBAIBAKBQCAQCAQCgUAgEAgEAoFAIBAIBAKBQCAQCAQCgUAgEAgEAoFAIBAIBAKBQCAQCAQCgUAgEAgEAoFAIBAIBAKBQCAQCAQCgUAgEAgEAoFAIBAIBAKBQCAQCAQCgUAgEAgEAoFAIBAIBAKBQCAQCAQCgUAgEAgEAoFAIBAIBAKBQCAQCAQCgUAgEAgEAoFAIBAIBAKBQCAQCAQCgUAgEAgEAsFXgf8PWIqrjlHI7dkAAAAldEVYdGRhdGU6Y3JlYXRlADIwMjQtMDMtMjlUMDQ6Mjg6MjUrMDA6MDBhM1Y7AAAAJXRFWHRkYXRlOm1vZGlmeQAyMDI0LTAzLTI5VDA0OjI4OjI1KzAwOjAwEG7uhwAAAABJRU5ErkJggg==', 'aaaaaaaaaaaaaaaaaaaaaaaaaaaaadsdsds', NULL, '2024-10-27 02:45:14', '2024-10-27 02:45:14', NULL);
INSERT INTO `posts` (`id`, `user_id`, `title`, `image`, `content`, `posting_date`, `created_at`, `updated_at`, `deleted_at`) VALUES
(6, 4, 'aaaaaaaaaaaaavbbbbb', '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', 'aaaaaaaaaaaaaaaaaaaaaaaaaaaaadsdsds', '2024-10-27 02:48:06', '2024-10-27 02:48:06', '2024-10-27 02:48:06', NULL);
INSERT INTO `posts` (`id`, `user_id`, `title`, `image`, `content`, `posting_date`, `created_at`, `updated_at`, `deleted_at`) VALUES
(7, 5, 'phantuan', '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', 'tuanphan', '2024-10-27 03:02:53', '2024-10-27 02:51:59', '2024-10-27 03:03:38', NULL),
(8, 13, 'abc', NULL, 'ssssssssssssssssssss', '2024-10-27 02:58:35', '2024-10-27 02:58:35', '2024-10-27 03:04:25', NULL);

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
  `updated_at` timestamp NULL DEFAULT NULL,
  `deleted_at` timestamp NULL DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Đang đổ dữ liệu cho bảng `reviews`
--

INSERT INTO `reviews` (`id`, `star`, `content`, `user_id`, `product_id`, `created_at`, `updated_at`, `deleted_at`) VALUES
(3, '1', 'Illum sit inventore magni veniam repudiandae ut aspernatur ex. Tempore distinctio in quis ipsam.', 4, 2, '2024-10-22 10:38:47', '2024-10-22 10:38:47', NULL),
(4, '5', 'Eius nobis quos enim dolor qui. Alias officiis laboriosam nulla delectus laudantium eos. Repellendus et qui neque aspernatur facilis voluptatem sed. Sit ab excepturi tenetur corrupti omnis sed.', 4, 7, '2024-10-22 10:38:47', '2024-10-22 10:38:47', NULL),
(5, '3', 'Maxime ipsum ratione atque enim consequatur ea voluptatum. Est et eligendi soluta ea. Eos numquam et totam. Eligendi earum quam ab excepturi ex.', 3, 5, '2024-10-22 10:38:47', '2024-10-22 10:38:47', NULL),
(6, '5', 'Rerum itaque veritatis eius. Delectus officia est velit sunt. Saepe voluptatem ab sunt eveniet commodi ut. Quibusdam velit quos eum facilis rerum.', 1, 3, '2024-10-22 10:38:47', '2024-10-22 10:38:47', NULL),
(7, '5', 'Et rerum nihil delectus sed. Cumque et aut eligendi sint dolorem laborum. Aut rem repudiandae eos animi quo commodi laborum. Pariatur aspernatur minima occaecati nihil et.', 4, 7, '2024-10-22 10:38:47', '2024-10-27 00:48:32', NULL);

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
  `role` enum('admin','employee','user') NOT NULL,
  `remember_token` varchar(100) DEFAULT NULL,
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL,
  `deleted_at` timestamp NULL DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Đang đổ dữ liệu cho bảng `users`
--

INSERT INTO `users` (`id`, `user_code`, `name`, `email`, `email_verified_at`, `phone`, `image`, `address`, `password`, `status`, `role`, `remember_token`, `created_at`, `updated_at`, `deleted_at`) VALUES
(1, 'Ut repellendus.', 'tuanphan', 'tuan@gmail.com', NULL, '01233333333', '', 'HCM', '$2y$10$MTNyLk/fMAGHC8YGL2mVi.2BVqNF13Ww31p4VujLX.sPE2mv2pdRe', 'active', 'user', 'uvKJVAlibs', '2024-10-22 09:36:12', '2024-10-26 19:45:19', NULL),
(2, 'Ea ut illum et.', 'abec', 'abc@gmail.com', NULL, '0123456789', '', 'hanoi', '$2y$10$kZffqD9xer99Ac8kjBybYevmzEqnXoggg5auvUKmb2CXZ6j6TLzNO', 'active', 'employee', 'PN7YU0NR5o', '2024-10-22 09:36:12', '2024-10-26 19:32:32', NULL),
(3, 'Velit similique.', 'Prof. Gerda Reilly Jr.', 'tate69@example.net', NULL, '872-974-4177', '', '2973 Schmitt Prairie Apt. 156\nLake Shayne, AZ 59141', '$2y$10$7BdeQyiCHC0eBrjuOZ8yDOtyu1YVLmujwrohvop0OiKdvbpOshOYK', 'active', 'user', 'OPV6RJf0EW', '2024-10-22 09:36:12', '2024-10-22 09:36:12', NULL),
(4, 'Consequatur porro.', 'Anahi Cormier', 'effie40@example.com', NULL, '+1.878.784.4062', '', '468 Randy Mall\nErnieview, WY 27363', '$2y$10$rzj35KZcVH6711EfppJhmeAVRO2JzCyHWXZdBgQxJckQjyPWQM5oK', 'active', 'admin', '3XlV3GhgJw', '2024-10-22 09:36:12', '2024-10-22 09:36:12', NULL),
(5, 'Optio est.', 'Alexzander Prohaska III', 'zula.feil@example.net', NULL, '+1 (308) 614-9199', '', '1568 Kohler Mountains\nPort Patrick, WV 97282-4378', '$2y$10$SSRAhX7YEw/pilw0RySTTuasB9ZO13Ugy4jipJawSQbA7j1bGToai', 'active', 'admin', 'ggWykt9bQu', '2024-10-22 09:36:12', '2024-10-22 09:36:12', NULL),
(13, 'USER-BMC964', 'admin', 'admin@gmail.com', NULL, '0123456789', '', 'Hà Nội', '$2y$10$ANHRejTZCPfVzeWVcdrki.N2g8iYAaZp.RJ4TDdHqClAFC1WvMjOC', 'active', 'admin', NULL, '2024-10-26 09:49:37', '2024-10-26 09:49:37', NULL),
(14, 'USER-YLM795', 'hihi', 'haha@gmail.com', NULL, '01222222222', '', 'HN', '$2y$10$1WmRQtxF3ADL1xYaW6KXd.79OUwjgowpvyNyKQH8xu6FfSfPN6OV2', 'active', 'admin', NULL, '2024-10-28 02:23:01', '2024-10-28 02:30:11', NULL),
(16, 'USER-QLR565', 'hihi', 'hahha@gmail.com', NULL, '01222222222', '', 'HN', '$2y$10$NLv7WxXQKyxaQLuIO8u0g.NW6CxoP..FFoZcWh.J9d/rcH73OGHdO', 'active', 'employee', NULL, '2024-10-28 02:32:19', '2024-10-28 02:36:06', NULL),
(17, 'USER-MRK343', 'phantun', 'phantuan@gmail.com', NULL, '02222222222', 'images/LjaLNaPoajDKUleSEay79GnQchXClgQociQkr8qc.png', 'hn', '$2y$10$3DlWksgGU.Pth/QOX.QeH.8/pw4gJo/vYV9.HmHRa/fWZdvHweFvS', 'active', 'user', NULL, '2024-10-29 10:14:16', '2024-10-29 10:14:16', NULL),
(18, 'USER-LWA900', 'phantun', 'phantua3n@gmail.com', NULL, '02222222222', 'images/FfrrJzNE6gOh4hSMcxQPC88Z7r1N9HiWLA3kFpAU.png', 'hn', '$2y$10$uq/kpmWhEwm8/rYGekkc1eWTqiv7K2yfXD8WZofVfbUuidTodJvDi', 'active', 'user', NULL, '2024-10-29 10:30:58', '2024-10-29 10:30:58', NULL);

-- --------------------------------------------------------

--
-- Cấu trúc bảng cho bảng `variant_products`
--

CREATE TABLE `variant_products` (
  `id` bigint(20) UNSIGNED NOT NULL,
  `image` text NOT NULL,
  `sale_price` decimal(10,2) NOT NULL,
  `quantity` int(11) NOT NULL,
  `stock` int(11) NOT NULL,
  `color` enum('đen','trắng') NOT NULL,
  `sizes` enum('36','37','38','39','40','41','42','43','44','45') NOT NULL,
  `product_id` bigint(20) UNSIGNED DEFAULT NULL,
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL,
  `deleted_at` timestamp NULL DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Đang đổ dữ liệu cho bảng `variant_products`
--

INSERT INTO `variant_products` (`id`, `image`, `sale_price`, `quantity`, `stock`, `color`, `sizes`, `product_id`, `created_at`, `updated_at`, `deleted_at`) VALUES
(1, '', 6936624.00, 401, 11, 'đen', '45', 4, '2024-10-28 01:48:24', '2024-10-28 01:48:24', NULL),
(2, '', 3904167.00, 243, 39, 'trắng', '39', 3, '2024-10-28 01:54:18', '2024-10-28 01:54:18', NULL),
(3, '', 1509403.00, 182, 42, 'đen', '38', 5, '2024-10-28 01:54:18', '2024-10-28 01:54:18', NULL),
(4, '', 1267804.00, 442, 40, 'đen', '41', 1, '2024-10-28 01:54:18', '2024-10-28 01:54:18', NULL),
(5, '', 6494593.00, 220, 30, 'trắng', '39', 1, '2024-10-28 01:54:18', '2024-10-28 01:54:18', NULL),
(6, '', 2791105.00, 298, 25, 'trắng', '43', 4, '2024-10-28 01:54:18', '2024-10-28 01:54:18', NULL),
(7, '', 6959815.00, 214, 16, 'đen', '40', 2, '2024-10-28 01:54:18', '2024-10-28 01:54:18', NULL),
(8, '', 3475949.00, 303, 24, 'trắng', '41', 5, '2024-10-28 01:54:18', '2024-10-28 01:54:18', NULL),
(9, '', 2115348.00, 318, 13, 'trắng', '42', 4, '2024-10-28 01:54:18', '2024-10-28 01:54:18', NULL),
(10, '', 9034731.00, 135, 16, 'trắng', '38', 4, '2024-10-28 01:54:18', '2024-10-28 01:54:18', NULL),
(11, '', 1310225.00, 162, 15, 'đen', '36', 3, '2024-10-28 01:54:18', '2024-10-28 01:54:18', NULL);

-- --------------------------------------------------------

--
-- Cấu trúc bảng cho bảng `vouchers`
--

CREATE TABLE `vouchers` (
  `id` bigint(20) UNSIGNED NOT NULL,
  `discount_code` varchar(20) NOT NULL,
  `percent` decimal(5,2) DEFAULT NULL,
  `condition` longtext NOT NULL,
  `status` enum('active','deactive') NOT NULL,
  `start_date` date NOT NULL,
  `end_date` date NOT NULL,
  `limit` text DEFAULT NULL,
  `product_ids` varchar(40) NOT NULL,
  `user_ids` bigint(20) UNSIGNED DEFAULT NULL,
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Đang đổ dữ liệu cho bảng `vouchers`
--

INSERT INTO `vouchers` (`id`, `discount_code`, `percent`, `condition`, `status`, `start_date`, `end_date`, `limit`, `product_ids`, `user_ids`, `created_at`, `updated_at`) VALUES
(1, 'ABC84WN', 23.31, 'Commodi reiciendis voluptatum expedita aut cum debitis et. Suscipit harum ut ratione cum.', 'active', '2024-10-22', '2024-11-14', '9', '2,5', 5, '2024-10-22 10:09:36', '2024-10-22 10:09:36'),
(2, 'ABC80LW', 31.59, 'Quis eligendi voluptatibus amet. Nemo omnis quis id commodi.', 'active', '2024-10-22', '2024-11-01', '6', '5,2', 5, '2024-10-22 10:09:36', '2024-10-22 10:09:36'),
(3, 'ABC27WP', 23.95, 'Eum velit quia et libero. Accusantium fuga amet et. Sequi et omnis quasi qui maiores et.', 'active', '2024-10-22', '2024-11-06', '7', '4', 4, '2024-10-22 10:09:36', '2024-10-22 10:09:36'),
(4, 'ABC52ER', 6.61, 'Vero dicta est repellendus cumque atque. Deserunt excepturi iusto velit possimus illo.', 'active', '2024-10-22', '2024-11-04', '7', '2', 2, '2024-10-22 10:09:36', '2024-10-22 10:09:36'),
(5, 'ABC17WS', 49.53, 'Ab itaque neque et aut eius. Velit sunt porro architecto itaque dignissimos.', 'active', '2024-10-22', '2024-11-07', '9', '5', 3, '2024-10-22 10:09:36', '2024-10-22 10:09:36');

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
-- Chỉ mục cho bảng `order_items`
--
ALTER TABLE `order_items`
  ADD PRIMARY KEY (`id`),
  ADD KEY `order_items_order_id_foreign` (`order_id`),
  ADD KEY `order_items_product_id_foreign` (`product_id`);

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
-- Chỉ mục cho bảng `posts`
--
ALTER TABLE `posts`
  ADD PRIMARY KEY (`id`),
  ADD KEY `posts_user_id_foreign` (`user_id`);

--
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
  ADD KEY `variant_products_product_id_foreign` (`product_id`);

--
-- Chỉ mục cho bảng `vouchers`
--
ALTER TABLE `vouchers`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `vouchers_discount_code_unique` (`discount_code`),
  ADD KEY `vouchers_user_id_foreign` (`user_ids`);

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
  MODIFY `id` bigint(20) UNSIGNED NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=7;

--
-- AUTO_INCREMENT cho bảng `categories`
--
ALTER TABLE `categories`
  MODIFY `id` bigint(20) UNSIGNED NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=116;

--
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
  MODIFY `id` bigint(20) UNSIGNED NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=11;

--
-- AUTO_INCREMENT cho bảng `migrations`
--
ALTER TABLE `migrations`
  MODIFY `id` int(10) UNSIGNED NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=52;

--
-- AUTO_INCREMENT cho bảng `orders`
--
ALTER TABLE `orders`
  MODIFY `id` bigint(20) UNSIGNED NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=90;

--
-- AUTO_INCREMENT cho bảng `order_items`
--
ALTER TABLE `order_items`
  MODIFY `id` bigint(20) UNSIGNED NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=6;

--
-- AUTO_INCREMENT cho bảng `personal_access_tokens`
--
ALTER TABLE `personal_access_tokens`
  MODIFY `id` bigint(20) UNSIGNED NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=5;

--
-- AUTO_INCREMENT cho bảng `posts`
--
ALTER TABLE `posts`
  MODIFY `id` bigint(20) UNSIGNED NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=9;

--
-- AUTO_INCREMENT cho bảng `products`
--
ALTER TABLE `products`
  MODIFY `id` bigint(20) UNSIGNED NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=73;

--
-- AUTO_INCREMENT cho bảng `reviews`
--
ALTER TABLE `reviews`
  MODIFY `id` bigint(20) UNSIGNED NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=8;

--
-- AUTO_INCREMENT cho bảng `users`
--
ALTER TABLE `users`
  MODIFY `id` bigint(20) UNSIGNED NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=19;

--
-- AUTO_INCREMENT cho bảng `variant_products`
--
ALTER TABLE `variant_products`
  MODIFY `id` bigint(20) UNSIGNED NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=12;

--
-- AUTO_INCREMENT cho bảng `vouchers`
--
ALTER TABLE `vouchers`
  MODIFY `id` bigint(20) UNSIGNED NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=6;

--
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
  ADD CONSTRAINT `inventories_variant_id_foreign` FOREIGN KEY (`variant_id`) REFERENCES `variant_products` (`id`) ON DELETE SET NULL;

--
-- Các ràng buộc cho bảng `orders`
--
ALTER TABLE `orders`
  ADD CONSTRAINT `orders_discount_id_foreign` FOREIGN KEY (`discount_id`) REFERENCES `vouchers` (`id`) ON DELETE SET NULL,
  ADD CONSTRAINT `orders_user_id_foreign` FOREIGN KEY (`user_id`) REFERENCES `users` (`id`) ON DELETE CASCADE;

--
-- Các ràng buộc cho bảng `order_items`
--
ALTER TABLE `order_items`
  ADD CONSTRAINT `order_items_order_id_foreign` FOREIGN KEY (`order_id`) REFERENCES `orders` (`id`) ON DELETE CASCADE,
  ADD CONSTRAINT `order_items_product_id_foreign` FOREIGN KEY (`product_id`) REFERENCES `products` (`id`) ON DELETE SET NULL;

--
-- Các ràng buộc cho bảng `posts`
--
ALTER TABLE `posts`
  ADD CONSTRAINT `posts_user_id_foreign` FOREIGN KEY (`user_id`) REFERENCES `users` (`id`);

--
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
  ADD CONSTRAINT `variant_products_product_id_foreign` FOREIGN KEY (`product_id`) REFERENCES `products` (`id`) ON DELETE SET NULL;

--
-- Các ràng buộc cho bảng `vouchers`
--
ALTER TABLE `vouchers`
  ADD CONSTRAINT `vouchers_user_id_foreign` FOREIGN KEY (`user_ids`) REFERENCES `users` (`id`) ON DELETE SET NULL;
COMMIT;

/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
