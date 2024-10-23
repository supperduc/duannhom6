-- phpMyAdmin SQL Dump
-- version 5.2.1
-- https://www.phpmyadmin.net/
--
-- Máy chủ: 127.0.0.1
-- Thời gian đã tạo: Th10 23, 2024 lúc 05:31 PM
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
  `updated_at` timestamp NULL DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Đang đổ dữ liệu cho bảng `bonuts_points`
--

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

-- --------------------------------------------------------

--
-- Cấu trúc bảng cho bảng `categories`
--

CREATE TABLE `categories` (
  `id` bigint(20) UNSIGNED NOT NULL,
  `name` varchar(100) NOT NULL,
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Đang đổ dữ liệu cho bảng `categories`
--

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
  `updated_at` timestamp NULL DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Đang đổ dữ liệu cho bảng `favourite_products`
--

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

-- --------------------------------------------------------

--
-- Cấu trúc bảng cho bảng `galleries`
--

CREATE TABLE `galleries` (
  `id` bigint(20) UNSIGNED NOT NULL,
  `path` text NOT NULL,
  `type` enum('image','video') NOT NULL,
  `product_id` bigint(20) UNSIGNED DEFAULT NULL,
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Đang đổ dữ liệu cho bảng `galleries`
--

INSERT INTO `galleries` (`id`, `path`, `type`, `product_id`, `created_at`, `updated_at`) VALUES
(1, 'https://via.placeholder.com/640x480.png/006666?text=products+eligendi', 'image', 8, '2024-10-22 10:04:04', '2024-10-22 10:04:04'),
(2, 'https://via.placeholder.com/640x480.png/004444?text=products+tempore', 'video', 7, '2024-10-22 10:04:04', '2024-10-22 10:04:04'),
(3, 'https://via.placeholder.com/640x480.png/0022ff?text=products+inventore', 'image', 5, '2024-10-22 10:04:04', '2024-10-22 10:04:04'),
(4, 'https://via.placeholder.com/640x480.png/003366?text=products+enim', 'video', 9, '2024-10-22 10:04:04', '2024-10-22 10:04:04'),
(5, 'https://via.placeholder.com/640x480.png/0099bb?text=products+possimus', 'image', 4, '2024-10-22 10:04:04', '2024-10-22 10:04:04'),
(6, 'https://via.placeholder.com/640x480.png/0044ee?text=products+dignissimos', 'video', 7, '2024-10-22 10:04:04', '2024-10-22 10:04:04'),
(7, 'https://via.placeholder.com/640x480.png/002288?text=products+debitis', 'video', 6, '2024-10-22 10:04:04', '2024-10-22 10:04:04'),
(8, 'https://via.placeholder.com/640x480.png/006611?text=products+molestias', 'video', 9, '2024-10-22 10:04:04', '2024-10-22 10:04:04'),
(9, 'https://via.placeholder.com/640x480.png/0011dd?text=products+excepturi', 'video', 2, '2024-10-22 10:04:04', '2024-10-22 10:04:04'),
(10, 'https://via.placeholder.com/640x480.png/00dd99?text=products+necessitatibus', 'image', 3, '2024-10-22 10:04:04', '2024-10-22 10:04:04');

-- --------------------------------------------------------

--
-- Cấu trúc bảng cho bảng `inventories`
--

CREATE TABLE `inventories` (
  `id` bigint(20) UNSIGNED NOT NULL,
  `location` varchar(255) NOT NULL,
  `provide_id` bigint(20) UNSIGNED DEFAULT NULL,
  `product_id` bigint(20) UNSIGNED DEFAULT NULL,
  `variant_id` bigint(20) UNSIGNED DEFAULT NULL,
  `quantity` int(11) NOT NULL,
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Đang đổ dữ liệu cho bảng `inventories`
--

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
(29, '2024_10_22_164326_add_product_id_variant_products_table', 12);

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
  `discount_id` bigint(20) UNSIGNED DEFAULT NULL,
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Đang đổ dữ liệu cho bảng `orders`
--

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

-- --------------------------------------------------------

--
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
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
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

-- --------------------------------------------------------

--
-- Cấu trúc bảng cho bảng `posts`
--

CREATE TABLE `posts` (
  `id` bigint(20) UNSIGNED NOT NULL,
  `user_id` bigint(20) UNSIGNED NOT NULL,
  `name` varchar(100) NOT NULL,
  `description` longtext NOT NULL,
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL,
  `deleted_at` timestamp NULL DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Đang đổ dữ liệu cho bảng `posts`
--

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
  `updated_at` timestamp NULL DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Đang đổ dữ liệu cho bảng `reviews`
--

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
  `role_id` enum('1','2','3') NOT NULL DEFAULT '3',
  `remember_token` varchar(100) DEFAULT NULL,
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL,
  `deleted_at` timestamp NULL DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Đang đổ dữ liệu cho bảng `users`
--

INSERT INTO `users` (`id`, `user_code`, `name`, `email`, `email_verified_at`, `phone`, `image`, `address`, `password`, `status`, `role_id`, `remember_token`, `created_at`, `updated_at`, `deleted_at`) VALUES
(1, 'Ut repellendus.', 'Mr. Zackary Walter', 'hill.eleanore@example.com', NULL, '928-755-7897', '', '20937 Bahringer Gardens\nNew Ardith, UT 62767-2560', '$2y$10$TMg0pTH1zPUo0ALHWw2D9e4VZ2DYcYSzhz.5W3BwfTTcCyRL4zUs6', 'active', '3', 'uvKJVAlibs', '2024-10-22 09:36:12', '2024-10-22 09:36:12', NULL),
(2, 'Ea ut illum et.', 'Urban Upton', 'gmosciski@example.org', NULL, '1-803-514-3171', '', '4069 Lesch Stream\nWest Flavieville, AZ 60631-6231', '$2y$10$zI8sbDOuGyYYQ0mH649Ff.z82CoPD1K/Tico9R9saBF4utE/DrrDi', 'active', '2', 'PN7YU0NR5o', '2024-10-22 09:36:12', '2024-10-22 09:36:12', NULL),
(3, 'Velit similique.', 'Prof. Gerda Reilly Jr.', 'tate69@example.net', NULL, '872-974-4177', '', '2973 Schmitt Prairie Apt. 156\nLake Shayne, AZ 59141', '$2y$10$7BdeQyiCHC0eBrjuOZ8yDOtyu1YVLmujwrohvop0OiKdvbpOshOYK', 'active', '3', 'OPV6RJf0EW', '2024-10-22 09:36:12', '2024-10-22 09:36:12', NULL),
(4, 'Consequatur porro.', 'Anahi Cormier', 'effie40@example.com', NULL, '+1.878.784.4062', '', '468 Randy Mall\nErnieview, WY 27363', '$2y$10$rzj35KZcVH6711EfppJhmeAVRO2JzCyHWXZdBgQxJckQjyPWQM5oK', 'active', '1', '3XlV3GhgJw', '2024-10-22 09:36:12', '2024-10-22 09:36:12', NULL),
(5, 'Optio est.', 'Alexzander Prohaska III', 'zula.feil@example.net', NULL, '+1 (308) 614-9199', '', '1568 Kohler Mountains\nPort Patrick, WV 97282-4378', '$2y$10$SSRAhX7YEw/pilw0RySTTuasB9ZO13Ugy4jipJawSQbA7j1bGToai', 'active', '1', 'ggWykt9bQu', '2024-10-22 09:36:12', '2024-10-22 09:36:12', NULL);

-- --------------------------------------------------------

--
-- Cấu trúc bảng cho bảng `variant_products`
--

CREATE TABLE `variant_products` (
  `id` bigint(20) UNSIGNED NOT NULL,
  `image` text NOT NULL,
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
  `deleted_at` timestamp NULL DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Đang đổ dữ liệu cho bảng `variant_products`
--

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

-- --------------------------------------------------------

--
-- Cấu trúc bảng cho bảng `vouchers`
--

CREATE TABLE `vouchers` (
  `id` bigint(20) UNSIGNED NOT NULL,
  `discount_code` varchar(20) NOT NULL,
  `permanent` tinyint(1) DEFAULT NULL,
  `percent` decimal(5,2) DEFAULT NULL,
  `condition` longtext NOT NULL,
  `status` enum('active','deactive') NOT NULL,
  `start_date` date NOT NULL,
  `end_date` date NOT NULL,
  `limit` text DEFAULT NULL,
  `product_ids` varchar(40) NOT NULL,
  `user_id` bigint(20) UNSIGNED DEFAULT NULL,
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Đang đổ dữ liệu cho bảng `vouchers`
--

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
-- Chỉ mục cho bảng `colors`
--
ALTER TABLE `colors`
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
-- Chỉ mục cho bảng `galleries`
--
ALTER TABLE `galleries`
  ADD PRIMARY KEY (`id`),
  ADD KEY `galleries_product_id_foreign` (`product_id`);

--
-- Chỉ mục cho bảng `inventories`
--
ALTER TABLE `inventories`
  ADD PRIMARY KEY (`id`),
  ADD KEY `inventories_provide_id_foreign` (`provide_id`),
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
-- Chỉ mục cho bảng `photo_libaries`
--
ALTER TABLE `photo_libaries`
  ADD PRIMARY KEY (`id`),
  ADD KEY `photo_libaries_product_id_foreign` (`product_id`);

--
-- Chỉ mục cho bảng `posts`
--
ALTER TABLE `posts`
  ADD PRIMARY KEY (`id`),
  ADD KEY `posts_user_id_foreign` (`user_id`);

--
-- Chỉ mục cho bảng `post_details`
--
ALTER TABLE `post_details`
  ADD PRIMARY KEY (`id`),
  ADD KEY `post_details_post_id_foreign` (`post_id`);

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
  ADD KEY `variant_products_color_id_foreign` (`color_id`),
  ADD KEY `variant_products_size_id_foreign` (`size_id`),
  ADD KEY `variant_products_product_id_foreign` (`product_id`);

--
-- Chỉ mục cho bảng `vouchers`
--
ALTER TABLE `vouchers`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `vouchers_discount_code_unique` (`discount_code`),
  ADD KEY `vouchers_user_id_foreign` (`user_id`);

--
-- Chỉ mục cho bảng `vouchers_users`
--
ALTER TABLE `vouchers_users`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `vouchers_users_code_unique` (`code`),
  ADD KEY `vouchers_users_user_id_foreign` (`user_id`),
  ADD KEY `vouchers_users_voucher_id_foreign` (`voucher_id`);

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
  MODIFY `id` bigint(20) UNSIGNED NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=121;

--
-- AUTO_INCREMENT cho bảng `categories`
--
ALTER TABLE `categories`
  MODIFY `id` bigint(20) UNSIGNED NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=116;

--
-- AUTO_INCREMENT cho bảng `colors`
--
ALTER TABLE `colors`
  MODIFY `id` bigint(20) UNSIGNED NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=231;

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
-- AUTO_INCREMENT cho bảng `galleries`
--
ALTER TABLE `galleries`
  MODIFY `id` bigint(20) UNSIGNED NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=221;

--
-- AUTO_INCREMENT cho bảng `inventories`
--
ALTER TABLE `inventories`
  MODIFY `id` bigint(20) UNSIGNED NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=201;

--
-- AUTO_INCREMENT cho bảng `migrations`
--
ALTER TABLE `migrations`
  MODIFY `id` int(10) UNSIGNED NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=30;

--
-- AUTO_INCREMENT cho bảng `orders`
--
ALTER TABLE `orders`
  MODIFY `id` bigint(20) UNSIGNED NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=90;

--
-- AUTO_INCREMENT cho bảng `orders_details`
--
ALTER TABLE `orders_details`
  MODIFY `id` bigint(20) UNSIGNED NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=84;

--
-- AUTO_INCREMENT cho bảng `orders_histories`
--
ALTER TABLE `orders_histories`
  MODIFY `id` bigint(20) UNSIGNED NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=10;

--
-- AUTO_INCREMENT cho bảng `personal_access_tokens`
--
ALTER TABLE `personal_access_tokens`
  MODIFY `id` bigint(20) UNSIGNED NOT NULL AUTO_INCREMENT;

--
-- AUTO_INCREMENT cho bảng `photo_libaries`
--
ALTER TABLE `photo_libaries`
  MODIFY `id` bigint(20) UNSIGNED NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=134;

--
-- AUTO_INCREMENT cho bảng `posts`
--
ALTER TABLE `posts`
  MODIFY `id` bigint(20) UNSIGNED NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=51;

--
-- AUTO_INCREMENT cho bảng `post_details`
--
ALTER TABLE `post_details`
  MODIFY `id` bigint(20) UNSIGNED NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=47;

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

--
-- AUTO_INCREMENT cho bảng `variant_products`
--
ALTER TABLE `variant_products`
  MODIFY `id` bigint(20) UNSIGNED NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=28;

--
-- AUTO_INCREMENT cho bảng `vouchers`
--
ALTER TABLE `vouchers`
  MODIFY `id` bigint(20) UNSIGNED NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=6;

--
-- AUTO_INCREMENT cho bảng `vouchers_users`
--
ALTER TABLE `vouchers_users`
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
-- Các ràng buộc cho bảng `galleries`
--
ALTER TABLE `galleries`
  ADD CONSTRAINT `galleries_product_id_foreign` FOREIGN KEY (`product_id`) REFERENCES `products` (`id`) ON DELETE SET NULL;

--
-- Các ràng buộc cho bảng `inventories`
--
ALTER TABLE `inventories`
  ADD CONSTRAINT `inventories_product_id_foreign` FOREIGN KEY (`product_id`) REFERENCES `products` (`id`) ON DELETE SET NULL,
  ADD CONSTRAINT `inventories_provide_id_foreign` FOREIGN KEY (`provide_id`) REFERENCES `suppliers` (`id`) ON DELETE SET NULL,
  ADD CONSTRAINT `inventories_variant_id_foreign` FOREIGN KEY (`variant_id`) REFERENCES `variant_products` (`id`) ON DELETE SET NULL;

--
-- Các ràng buộc cho bảng `orders`
--
ALTER TABLE `orders`
  ADD CONSTRAINT `orders_discount_id_foreign` FOREIGN KEY (`discount_id`) REFERENCES `vouchers` (`id`) ON DELETE SET NULL,
  ADD CONSTRAINT `orders_user_id_foreign` FOREIGN KEY (`user_id`) REFERENCES `users` (`id`) ON DELETE CASCADE;

--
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

--
-- Các ràng buộc cho bảng `posts`
--
ALTER TABLE `posts`
  ADD CONSTRAINT `posts_user_id_foreign` FOREIGN KEY (`user_id`) REFERENCES `users` (`id`);

--
-- Các ràng buộc cho bảng `post_details`
--
ALTER TABLE `post_details`
  ADD CONSTRAINT `post_details_post_id_foreign` FOREIGN KEY (`post_id`) REFERENCES `posts` (`id`) ON DELETE CASCADE;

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
  ADD CONSTRAINT `variant_products_color_id_foreign` FOREIGN KEY (`color_id`) REFERENCES `colors` (`id`) ON DELETE SET NULL,
  ADD CONSTRAINT `variant_products_product_id_foreign` FOREIGN KEY (`product_id`) REFERENCES `products` (`id`),
  ADD CONSTRAINT `variant_products_size_id_foreign` FOREIGN KEY (`size_id`) REFERENCES `sizes` (`id`) ON DELETE SET NULL;

--
-- Các ràng buộc cho bảng `vouchers`
--
ALTER TABLE `vouchers`
  ADD CONSTRAINT `vouchers_user_id_foreign` FOREIGN KEY (`user_id`) REFERENCES `users` (`id`) ON DELETE SET NULL;

--
-- Các ràng buộc cho bảng `vouchers_users`
--
ALTER TABLE `vouchers_users`
  ADD CONSTRAINT `vouchers_users_user_id_foreign` FOREIGN KEY (`user_id`) REFERENCES `users` (`id`) ON DELETE CASCADE,
  ADD CONSTRAINT `vouchers_users_voucher_id_foreign` FOREIGN KEY (`voucher_id`) REFERENCES `vouchers` (`id`) ON DELETE CASCADE;
COMMIT;

/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
