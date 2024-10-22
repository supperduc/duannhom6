-- phpMyAdmin SQL Dump
-- version 5.2.1
-- https://www.phpmyadmin.net/
--
-- Máy chủ: 127.0.0.1
-- Thời gian đã tạo: Th10 22, 2024 lúc 07:50 PM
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
(15, 5, 738, 391, 44, '2024-10-22 09:54:10', '2024-10-22 09:54:10'),
(16, 5, 481, 352, 11, '2024-10-22 09:54:10', '2024-10-22 09:54:10'),
(17, 5, 863, 189, 78, '2024-10-22 09:59:25', '2024-10-22 09:59:25'),
(18, 3, 314, 240, 66, '2024-10-22 09:59:25', '2024-10-22 09:59:25'),
(19, 1, 751, 378, 21, '2024-10-22 09:59:25', '2024-10-22 09:59:25'),
(20, 1, 804, 42, 72, '2024-10-22 09:59:25', '2024-10-22 09:59:25'),
(21, 5, 758, 18, 43, '2024-10-22 09:59:25', '2024-10-22 09:59:25'),
(22, 2, 818, 63, 30, '2024-10-22 10:04:04', '2024-10-22 10:04:04'),
(23, 5, 454, 79, 24, '2024-10-22 10:04:04', '2024-10-22 10:04:04'),
(24, 2, 726, 149, 63, '2024-10-22 10:04:04', '2024-10-22 10:04:04'),
(25, 5, 584, 21, 66, '2024-10-22 10:04:04', '2024-10-22 10:04:04'),
(26, 2, 840, 386, 54, '2024-10-22 10:04:04', '2024-10-22 10:04:04'),
(27, 4, 440, 406, 14, '2024-10-22 10:05:38', '2024-10-22 10:05:38'),
(28, 4, 532, 217, 90, '2024-10-22 10:05:38', '2024-10-22 10:05:38'),
(29, 2, 362, 245, 24, '2024-10-22 10:05:38', '2024-10-22 10:05:38'),
(30, 3, 627, 249, 75, '2024-10-22 10:05:38', '2024-10-22 10:05:38'),
(31, 5, 361, 26, 29, '2024-10-22 10:05:38', '2024-10-22 10:05:38'),
(32, 2, 452, 62, 81, '2024-10-22 10:06:15', '2024-10-22 10:06:15'),
(33, 1, 645, 67, 56, '2024-10-22 10:06:15', '2024-10-22 10:06:15'),
(34, 1, 641, 250, 90, '2024-10-22 10:06:15', '2024-10-22 10:06:15'),
(35, 5, 474, 124, 11, '2024-10-22 10:06:15', '2024-10-22 10:06:15'),
(36, 5, 695, 406, 49, '2024-10-22 10:06:15', '2024-10-22 10:06:15'),
(37, 4, 531, 366, 35, '2024-10-22 10:10:08', '2024-10-22 10:10:08'),
(38, 1, 305, 54, 81, '2024-10-22 10:10:08', '2024-10-22 10:10:08'),
(39, 1, 728, 450, 2, '2024-10-22 10:10:08', '2024-10-22 10:10:08'),
(40, 4, 553, 14, 45, '2024-10-22 10:10:08', '2024-10-22 10:10:08'),
(41, 3, 52, 183, 48, '2024-10-22 10:10:08', '2024-10-22 10:10:08'),
(42, 4, 95, 372, 41, '2024-10-22 10:12:44', '2024-10-22 10:12:44'),
(43, 1, 444, 364, 94, '2024-10-22 10:12:44', '2024-10-22 10:12:44'),
(44, 5, 634, 396, 90, '2024-10-22 10:12:44', '2024-10-22 10:12:44'),
(45, 3, 341, 138, 49, '2024-10-22 10:12:44', '2024-10-22 10:12:44'),
(46, 3, 657, 48, 35, '2024-10-22 10:12:44', '2024-10-22 10:12:44'),
(47, 2, 530, 121, 51, '2024-10-22 10:14:29', '2024-10-22 10:14:29'),
(48, 4, 720, 412, 81, '2024-10-22 10:14:29', '2024-10-22 10:14:29'),
(49, 2, 797, 1, 90, '2024-10-22 10:14:29', '2024-10-22 10:14:29'),
(50, 2, 999, 459, 67, '2024-10-22 10:14:29', '2024-10-22 10:14:29'),
(51, 4, 966, 218, 64, '2024-10-22 10:14:29', '2024-10-22 10:14:29'),
(52, 1, 670, 54, 73, '2024-10-22 10:17:19', '2024-10-22 10:17:19'),
(53, 1, 369, 284, 59, '2024-10-22 10:17:19', '2024-10-22 10:17:19'),
(54, 2, 555, 240, 14, '2024-10-22 10:17:19', '2024-10-22 10:17:19'),
(55, 2, 182, 476, 79, '2024-10-22 10:17:19', '2024-10-22 10:17:19'),
(56, 1, 719, 460, 50, '2024-10-22 10:17:19', '2024-10-22 10:17:19'),
(57, 4, 389, 35, 36, '2024-10-22 10:18:54', '2024-10-22 10:18:54'),
(58, 5, 627, 440, 66, '2024-10-22 10:18:54', '2024-10-22 10:18:54'),
(59, 4, 415, 442, 95, '2024-10-22 10:18:54', '2024-10-22 10:18:54'),
(60, 2, 919, 419, 74, '2024-10-22 10:18:54', '2024-10-22 10:18:54'),
(61, 4, 824, 109, 31, '2024-10-22 10:18:54', '2024-10-22 10:18:54'),
(62, 1, 479, 104, 76, '2024-10-22 10:21:02', '2024-10-22 10:21:02'),
(63, 2, 408, 296, 44, '2024-10-22 10:21:02', '2024-10-22 10:21:02'),
(64, 3, 134, 112, 21, '2024-10-22 10:21:02', '2024-10-22 10:21:02'),
(65, 2, 698, 220, 47, '2024-10-22 10:21:02', '2024-10-22 10:21:02'),
(66, 4, 128, 6, 63, '2024-10-22 10:21:02', '2024-10-22 10:21:02'),
(67, 2, 469, 447, 19, '2024-10-22 10:21:22', '2024-10-22 10:21:22'),
(68, 3, 508, 36, 47, '2024-10-22 10:21:22', '2024-10-22 10:21:22'),
(69, 4, 498, 70, 4, '2024-10-22 10:21:22', '2024-10-22 10:21:22'),
(70, 5, 413, 363, 66, '2024-10-22 10:21:22', '2024-10-22 10:21:22'),
(71, 1, 251, 295, 91, '2024-10-22 10:21:22', '2024-10-22 10:21:22'),
(72, 4, 649, 202, 49, '2024-10-22 10:21:39', '2024-10-22 10:21:39'),
(73, 3, 423, 345, 72, '2024-10-22 10:21:39', '2024-10-22 10:21:39'),
(74, 3, 279, 29, 35, '2024-10-22 10:21:39', '2024-10-22 10:21:39'),
(75, 5, 837, 250, 43, '2024-10-22 10:21:39', '2024-10-22 10:21:39'),
(76, 3, 326, 16, 94, '2024-10-22 10:21:39', '2024-10-22 10:21:39'),
(77, 3, 155, 462, 27, '2024-10-22 10:22:20', '2024-10-22 10:22:20'),
(78, 3, 191, 40, 56, '2024-10-22 10:22:20', '2024-10-22 10:22:20'),
(79, 1, 764, 254, 97, '2024-10-22 10:22:20', '2024-10-22 10:22:20'),
(80, 5, 447, 18, 33, '2024-10-22 10:22:20', '2024-10-22 10:22:20'),
(81, 3, 142, 345, 86, '2024-10-22 10:22:20', '2024-10-22 10:22:20'),
(82, 5, 329, 178, 8, '2024-10-22 10:22:28', '2024-10-22 10:22:28'),
(83, 2, 497, 464, 8, '2024-10-22 10:22:28', '2024-10-22 10:22:28'),
(84, 3, 675, 481, 2, '2024-10-22 10:22:28', '2024-10-22 10:22:28'),
(85, 2, 311, 367, 76, '2024-10-22 10:22:28', '2024-10-22 10:22:28'),
(86, 4, 797, 434, 14, '2024-10-22 10:22:28', '2024-10-22 10:22:28'),
(87, 4, 256, 227, 11, '2024-10-22 10:23:28', '2024-10-22 10:23:28'),
(88, 5, 830, 219, 50, '2024-10-22 10:23:28', '2024-10-22 10:23:28'),
(89, 2, 677, 28, 59, '2024-10-22 10:23:28', '2024-10-22 10:23:28'),
(90, 5, 734, 447, 100, '2024-10-22 10:23:28', '2024-10-22 10:23:28'),
(91, 3, 945, 59, 82, '2024-10-22 10:23:28', '2024-10-22 10:23:28'),
(92, 1, 323, 215, 53, '2024-10-22 10:30:03', '2024-10-22 10:30:03'),
(93, 3, 717, 301, 80, '2024-10-22 10:30:03', '2024-10-22 10:30:03'),
(94, 4, 641, 498, 66, '2024-10-22 10:30:03', '2024-10-22 10:30:03'),
(95, 5, 990, 312, 86, '2024-10-22 10:30:03', '2024-10-22 10:30:03'),
(96, 4, 410, 263, 8, '2024-10-22 10:30:03', '2024-10-22 10:30:03'),
(97, 3, 445, 367, 4, '2024-10-22 10:31:35', '2024-10-22 10:31:35'),
(98, 4, 703, 427, 53, '2024-10-22 10:31:35', '2024-10-22 10:31:35'),
(99, 4, 584, 74, 94, '2024-10-22 10:31:35', '2024-10-22 10:31:35'),
(100, 2, 685, 472, 62, '2024-10-22 10:31:35', '2024-10-22 10:31:35'),
(101, 4, 277, 382, 0, '2024-10-22 10:31:35', '2024-10-22 10:31:35'),
(102, 5, 354, 214, 5, '2024-10-22 10:32:42', '2024-10-22 10:32:42'),
(103, 1, 371, 271, 24, '2024-10-22 10:32:42', '2024-10-22 10:32:42'),
(104, 1, 961, 213, 33, '2024-10-22 10:32:42', '2024-10-22 10:32:42'),
(105, 1, 86, 110, 43, '2024-10-22 10:32:42', '2024-10-22 10:32:42'),
(106, 5, 905, 455, 49, '2024-10-22 10:32:42', '2024-10-22 10:32:42'),
(107, 2, 772, 166, 40, '2024-10-22 10:34:29', '2024-10-22 10:34:29'),
(108, 3, 579, 435, 62, '2024-10-22 10:34:29', '2024-10-22 10:34:29'),
(109, 4, 602, 446, 97, '2024-10-22 10:34:29', '2024-10-22 10:34:29'),
(110, 5, 240, 25, 97, '2024-10-22 10:34:29', '2024-10-22 10:34:29'),
(111, 1, 405, 488, 5, '2024-10-22 10:34:29', '2024-10-22 10:34:29'),
(112, 4, 183, 411, 14, '2024-10-22 10:36:28', '2024-10-22 10:36:28'),
(113, 1, 730, 55, 62, '2024-10-22 10:36:28', '2024-10-22 10:36:28'),
(114, 1, 328, 166, 60, '2024-10-22 10:36:28', '2024-10-22 10:36:28'),
(115, 5, 983, 456, 52, '2024-10-22 10:36:28', '2024-10-22 10:36:28'),
(116, 3, 773, 493, 95, '2024-10-22 10:36:28', '2024-10-22 10:36:28'),
(117, 4, 790, 456, 57, '2024-10-22 10:37:31', '2024-10-22 10:37:31'),
(118, 4, 955, 128, 29, '2024-10-22 10:37:31', '2024-10-22 10:37:31'),
(119, 2, 408, 165, 25, '2024-10-22 10:37:31', '2024-10-22 10:37:31'),
(120, 3, 226, 321, 34, '2024-10-22 10:37:31', '2024-10-22 10:37:31'),
(121, 4, 767, 296, 27, '2024-10-22 10:37:31', '2024-10-22 10:37:31'),
(122, 4, 343, 448, 97, '2024-10-22 10:38:47', '2024-10-22 10:38:47'),
(123, 3, 543, 245, 35, '2024-10-22 10:38:47', '2024-10-22 10:38:47'),
(124, 2, 884, 194, 23, '2024-10-22 10:38:47', '2024-10-22 10:38:47'),
(125, 1, 589, 137, 22, '2024-10-22 10:38:47', '2024-10-22 10:38:47'),
(126, 3, 319, 45, 94, '2024-10-22 10:38:47', '2024-10-22 10:38:47'),
(127, 5, 113, 41, 74, '2024-10-22 10:39:25', '2024-10-22 10:39:25'),
(128, 1, 754, 87, 71, '2024-10-22 10:39:25', '2024-10-22 10:39:25'),
(129, 4, 308, 97, 1, '2024-10-22 10:39:25', '2024-10-22 10:39:25'),
(130, 3, 325, 43, 20, '2024-10-22 10:39:25', '2024-10-22 10:39:25'),
(131, 1, 366, 316, 15, '2024-10-22 10:39:25', '2024-10-22 10:39:25');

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
(117, 'Adidas', 'https://ipleader.vn/wp-content/uploads/2019/02/5-1.jpg', NULL, NULL),
(118, 'Converse', 'https://drake.vn/image/catalog/H%C3%ACnh%20content/converse-chuck-taylor-all-star-logo-play/Converse-chuck-taylor-all-star-logo-play-7.jpg', NULL, NULL),
(119, 'Puma', 'https://img.vuahanghieu.com/unsafe/1200x0/left/top/smart/filters:quality(90)/https://admin.vuahanghieu.com/upload/news/2021/01/tim-hieu-lich-su-ra-doi-va-phat-trien-cua-thuong-hieu-puma-05012021111158.jpg', NULL, NULL),
(120, 'New Blance', 'https://mediaelly.sgp1.digitaloceanspaces.com/uploads/2021/05/09222258/nhung-dieu-thu-vi-ve-giay-new-balance.2.jpg', NULL, NULL),
(121, 'Nike', 'https://icheck.com.vn/wp-content/uploads/2022/06/nhan-hieu-nike.jpg', NULL, NULL),
(122, 'Bitis', 'https://cdn-copck.nitrocdn.com/WwybsgZzWtFojdWowVAajDJCKuMAXRVm/assets/images/optimized/rev-327d879/rubicmarketing.com/wp-content/uploads/2022/12/y-nghia-logo-bitis.jpg', NULL, NULL),
(123, 'Adidas', 'https://ipleader.vn/wp-content/uploads/2019/02/5-1.jpg', NULL, NULL),
(124, 'Converse', 'https://drake.vn/image/catalog/H%C3%ACnh%20content/converse-chuck-taylor-all-star-logo-play/Converse-chuck-taylor-all-star-logo-play-7.jpg', NULL, NULL),
(125, 'Puma', 'https://img.vuahanghieu.com/unsafe/1200x0/left/top/smart/filters:quality(90)/https://admin.vuahanghieu.com/upload/news/2021/01/tim-hieu-lich-su-ra-doi-va-phat-trien-cua-thuong-hieu-puma-05012021111158.jpg', NULL, NULL),
(126, 'New Blance', 'https://mediaelly.sgp1.digitaloceanspaces.com/uploads/2021/05/09222258/nhung-dieu-thu-vi-ve-giay-new-balance.2.jpg', NULL, NULL),
(127, 'Nike', 'https://icheck.com.vn/wp-content/uploads/2022/06/nhan-hieu-nike.jpg', NULL, NULL),
(128, 'Bitis', 'https://cdn-copck.nitrocdn.com/WwybsgZzWtFojdWowVAajDJCKuMAXRVm/assets/images/optimized/rev-327d879/rubicmarketing.com/wp-content/uploads/2022/12/y-nghia-logo-bitis.jpg', NULL, NULL),
(129, 'Adidas', 'https://ipleader.vn/wp-content/uploads/2019/02/5-1.jpg', NULL, NULL),
(130, 'Converse', 'https://drake.vn/image/catalog/H%C3%ACnh%20content/converse-chuck-taylor-all-star-logo-play/Converse-chuck-taylor-all-star-logo-play-7.jpg', NULL, NULL),
(131, 'Puma', 'https://img.vuahanghieu.com/unsafe/1200x0/left/top/smart/filters:quality(90)/https://admin.vuahanghieu.com/upload/news/2021/01/tim-hieu-lich-su-ra-doi-va-phat-trien-cua-thuong-hieu-puma-05012021111158.jpg', NULL, NULL),
(132, 'New Blance', 'https://mediaelly.sgp1.digitaloceanspaces.com/uploads/2021/05/09222258/nhung-dieu-thu-vi-ve-giay-new-balance.2.jpg', NULL, NULL),
(133, 'Nike', 'https://icheck.com.vn/wp-content/uploads/2022/06/nhan-hieu-nike.jpg', NULL, NULL),
(134, 'Bitis', 'https://cdn-copck.nitrocdn.com/WwybsgZzWtFojdWowVAajDJCKuMAXRVm/assets/images/optimized/rev-327d879/rubicmarketing.com/wp-content/uploads/2022/12/y-nghia-logo-bitis.jpg', NULL, NULL),
(135, 'Adidas', 'https://ipleader.vn/wp-content/uploads/2019/02/5-1.jpg', NULL, NULL),
(136, 'Converse', 'https://drake.vn/image/catalog/H%C3%ACnh%20content/converse-chuck-taylor-all-star-logo-play/Converse-chuck-taylor-all-star-logo-play-7.jpg', NULL, NULL),
(137, 'Puma', 'https://img.vuahanghieu.com/unsafe/1200x0/left/top/smart/filters:quality(90)/https://admin.vuahanghieu.com/upload/news/2021/01/tim-hieu-lich-su-ra-doi-va-phat-trien-cua-thuong-hieu-puma-05012021111158.jpg', NULL, NULL),
(138, 'New Blance', 'https://mediaelly.sgp1.digitaloceanspaces.com/uploads/2021/05/09222258/nhung-dieu-thu-vi-ve-giay-new-balance.2.jpg', NULL, NULL),
(139, 'Nike', 'https://icheck.com.vn/wp-content/uploads/2022/06/nhan-hieu-nike.jpg', NULL, NULL),
(140, 'Bitis', 'https://cdn-copck.nitrocdn.com/WwybsgZzWtFojdWowVAajDJCKuMAXRVm/assets/images/optimized/rev-327d879/rubicmarketing.com/wp-content/uploads/2022/12/y-nghia-logo-bitis.jpg', NULL, NULL),
(141, 'Adidas', 'https://ipleader.vn/wp-content/uploads/2019/02/5-1.jpg', NULL, NULL),
(142, 'Converse', 'https://drake.vn/image/catalog/H%C3%ACnh%20content/converse-chuck-taylor-all-star-logo-play/Converse-chuck-taylor-all-star-logo-play-7.jpg', NULL, NULL),
(143, 'Puma', 'https://img.vuahanghieu.com/unsafe/1200x0/left/top/smart/filters:quality(90)/https://admin.vuahanghieu.com/upload/news/2021/01/tim-hieu-lich-su-ra-doi-va-phat-trien-cua-thuong-hieu-puma-05012021111158.jpg', NULL, NULL),
(144, 'New Blance', 'https://mediaelly.sgp1.digitaloceanspaces.com/uploads/2021/05/09222258/nhung-dieu-thu-vi-ve-giay-new-balance.2.jpg', NULL, NULL),
(145, 'Nike', 'https://icheck.com.vn/wp-content/uploads/2022/06/nhan-hieu-nike.jpg', NULL, NULL),
(146, 'Bitis', 'https://cdn-copck.nitrocdn.com/WwybsgZzWtFojdWowVAajDJCKuMAXRVm/assets/images/optimized/rev-327d879/rubicmarketing.com/wp-content/uploads/2022/12/y-nghia-logo-bitis.jpg', NULL, NULL),
(147, 'Adidas', 'https://ipleader.vn/wp-content/uploads/2019/02/5-1.jpg', NULL, NULL),
(148, 'Converse', 'https://drake.vn/image/catalog/H%C3%ACnh%20content/converse-chuck-taylor-all-star-logo-play/Converse-chuck-taylor-all-star-logo-play-7.jpg', NULL, NULL),
(149, 'Puma', 'https://img.vuahanghieu.com/unsafe/1200x0/left/top/smart/filters:quality(90)/https://admin.vuahanghieu.com/upload/news/2021/01/tim-hieu-lich-su-ra-doi-va-phat-trien-cua-thuong-hieu-puma-05012021111158.jpg', NULL, NULL),
(150, 'New Blance', 'https://mediaelly.sgp1.digitaloceanspaces.com/uploads/2021/05/09222258/nhung-dieu-thu-vi-ve-giay-new-balance.2.jpg', NULL, NULL),
(151, 'Nike', 'https://icheck.com.vn/wp-content/uploads/2022/06/nhan-hieu-nike.jpg', NULL, NULL),
(152, 'Bitis', 'https://cdn-copck.nitrocdn.com/WwybsgZzWtFojdWowVAajDJCKuMAXRVm/assets/images/optimized/rev-327d879/rubicmarketing.com/wp-content/uploads/2022/12/y-nghia-logo-bitis.jpg', NULL, NULL),
(153, 'Adidas', 'https://ipleader.vn/wp-content/uploads/2019/02/5-1.jpg', NULL, NULL),
(154, 'Converse', 'https://drake.vn/image/catalog/H%C3%ACnh%20content/converse-chuck-taylor-all-star-logo-play/Converse-chuck-taylor-all-star-logo-play-7.jpg', NULL, NULL),
(155, 'Puma', 'https://img.vuahanghieu.com/unsafe/1200x0/left/top/smart/filters:quality(90)/https://admin.vuahanghieu.com/upload/news/2021/01/tim-hieu-lich-su-ra-doi-va-phat-trien-cua-thuong-hieu-puma-05012021111158.jpg', NULL, NULL),
(156, 'New Blance', 'https://mediaelly.sgp1.digitaloceanspaces.com/uploads/2021/05/09222258/nhung-dieu-thu-vi-ve-giay-new-balance.2.jpg', NULL, NULL);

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
(20, 5, 3, NULL, 7, 4227754.31, 5320453.40, '2024-10-22 10:05:38', '2024-10-22 10:05:38', NULL),
(21, 3, 1, 26, 5, 6523830.91, 1764049.57, '2024-10-22 10:06:15', '2024-10-22 10:06:15', NULL),
(22, 4, 7, NULL, 8, 4646410.87, 5189440.08, '2024-10-22 10:06:15', '2024-10-22 10:06:15', NULL),
(23, 2, 7, 27, 6, 5792046.13, 1823028.38, '2024-10-22 10:06:15', '2024-10-22 10:06:15', NULL),
(24, 1, 6, 24, 7, 7541407.05, 1272509.50, '2024-10-22 10:06:15', '2024-10-22 10:06:15', NULL),
(25, 3, 8, 21, 6, 7694150.78, 7030018.34, '2024-10-22 10:06:15', '2024-10-22 10:06:15', NULL),
(26, 2, 7, NULL, 5, 3001597.06, 3175319.53, '2024-10-22 10:10:08', '2024-10-22 10:10:08', NULL),
(27, 2, 7, NULL, 4, 9164428.37, 6724404.12, '2024-10-22 10:10:08', '2024-10-22 10:10:08', NULL),
(28, 1, 1, 23, 4, 1727679.49, 1143891.83, '2024-10-22 10:10:08', '2024-10-22 10:10:08', NULL),
(29, 1, 1, 24, 9, 1701180.64, 1764865.25, '2024-10-22 10:10:08', '2024-10-22 10:10:08', NULL),
(30, 2, 7, NULL, 5, 3640041.56, 4149801.37, '2024-10-22 10:10:08', '2024-10-22 10:10:08', NULL),
(31, 1, 8, NULL, 4, 6540641.77, 3986291.77, '2024-10-22 10:12:44', '2024-10-22 10:12:44', NULL),
(32, 2, 5, NULL, 10, 2861268.62, 3549994.19, '2024-10-22 10:12:44', '2024-10-22 10:12:44', NULL),
(33, 1, 6, 23, 3, 1263757.75, 4748618.49, '2024-10-22 10:12:44', '2024-10-22 10:12:44', NULL),
(34, 3, 9, NULL, 7, 9163848.38, 7858491.18, '2024-10-22 10:12:44', '2024-10-22 10:12:44', NULL),
(35, 1, 6, 24, 10, 6064424.06, 2311922.26, '2024-10-22 10:12:44', '2024-10-22 10:12:44', NULL),
(36, 4, 7, 21, 7, 1005682.14, 7799450.71, '2024-10-22 10:14:29', '2024-10-22 10:14:29', NULL),
(37, 3, 7, 23, 9, 362701.67, 1138904.54, '2024-10-22 10:14:29', '2024-10-22 10:14:29', NULL),
(38, 1, 8, NULL, 8, 7885579.58, 6279754.59, '2024-10-22 10:14:29', '2024-10-22 10:14:29', NULL),
(39, 5, 9, 18, 4, 4866819.72, 2974553.17, '2024-10-22 10:14:29', '2024-10-22 10:14:29', NULL),
(40, 5, 2, 25, 7, 2975912.75, 7581604.73, '2024-10-22 10:14:29', '2024-10-22 10:14:29', NULL),
(41, 5, 9, NULL, 5, 330639.54, 8257937.90, '2024-10-22 10:17:19', '2024-10-22 10:17:19', NULL),
(42, 3, 10, 22, 2, 2237215.21, 2386405.32, '2024-10-22 10:17:19', '2024-10-22 10:17:19', NULL),
(43, 4, 6, NULL, 9, 743032.62, 8273680.74, '2024-10-22 10:17:19', '2024-10-22 10:17:19', NULL),
(44, 2, 6, 19, 2, 1652644.15, 5308537.78, '2024-10-22 10:17:19', '2024-10-22 10:17:19', NULL),
(45, 4, 9, 22, 2, 2729328.89, 578689.76, '2024-10-22 10:17:19', '2024-10-22 10:17:19', NULL),
(46, 2, 3, 26, 7, 9231913.41, 6578289.54, '2024-10-22 10:18:54', '2024-10-22 10:18:54', NULL),
(47, 3, 9, 20, 10, 4298490.11, 3620171.88, '2024-10-22 10:18:54', '2024-10-22 10:18:54', NULL),
(48, 3, 9, 27, 8, 2098515.43, 5704389.95, '2024-10-22 10:18:54', '2024-10-22 10:18:54', NULL),
(49, 3, 1, 26, 10, 1504862.87, 6715109.12, '2024-10-22 10:18:54', '2024-10-22 10:18:54', NULL),
(50, 5, 3, 21, 9, 7860513.12, 6875120.51, '2024-10-22 10:18:54', '2024-10-22 10:18:54', NULL),
(51, 4, 7, NULL, 8, 1308948.39, 7276957.70, '2024-10-22 10:21:02', '2024-10-22 10:21:02', NULL),
(52, 1, 9, NULL, 5, 9206364.11, 2494704.24, '2024-10-22 10:21:02', '2024-10-22 10:21:02', NULL),
(53, 3, 5, NULL, 6, 9507301.52, 309574.36, '2024-10-22 10:21:02', '2024-10-22 10:21:02', NULL),
(54, 4, 2, 23, 2, 9509669.97, 8831172.90, '2024-10-22 10:21:02', '2024-10-22 10:21:02', NULL),
(55, 2, 9, NULL, 8, 8302990.07, 691709.07, '2024-10-22 10:21:02', '2024-10-22 10:21:02', NULL),
(56, 5, 2, 20, 10, 3452570.14, 130199.25, '2024-10-22 10:21:22', '2024-10-22 10:21:22', NULL),
(57, 4, 9, NULL, 6, 5445642.56, 3535737.05, '2024-10-22 10:21:22', '2024-10-22 10:21:22', NULL),
(58, 2, 4, 23, 8, 9924767.61, 1874806.43, '2024-10-22 10:21:22', '2024-10-22 10:21:22', NULL),
(59, 5, 4, NULL, 9, 4434348.17, 6812340.57, '2024-10-22 10:21:22', '2024-10-22 10:21:22', NULL),
(60, 3, 9, 23, 7, 7909185.44, 2088318.59, '2024-10-22 10:21:22', '2024-10-22 10:21:22', NULL),
(61, 2, 5, 24, 2, 7039010.61, 3985837.05, '2024-10-22 10:21:39', '2024-10-22 10:21:39', NULL),
(62, 2, 1, NULL, 7, 5839005.62, 943571.51, '2024-10-22 10:21:39', '2024-10-22 10:21:39', NULL),
(63, 1, 4, NULL, 8, 8796137.74, 3520647.24, '2024-10-22 10:21:39', '2024-10-22 10:21:39', NULL),
(64, 2, 1, NULL, 4, 9120638.91, 7281009.20, '2024-10-22 10:21:39', '2024-10-22 10:21:39', NULL),
(65, 4, 8, 26, 2, 6966222.70, 8384923.93, '2024-10-22 10:21:39', '2024-10-22 10:21:39', NULL),
(66, 5, 7, 23, 10, 3956447.20, 9670023.50, '2024-10-22 10:22:20', '2024-10-22 10:22:20', NULL),
(67, 1, 7, NULL, 8, 6479240.90, 1646468.56, '2024-10-22 10:22:20', '2024-10-22 10:22:20', NULL),
(68, 5, 6, NULL, 7, 8340778.84, 933931.58, '2024-10-22 10:22:20', '2024-10-22 10:22:20', NULL),
(69, 2, 2, NULL, 3, 8125438.60, 3742327.52, '2024-10-22 10:22:20', '2024-10-22 10:22:20', NULL),
(70, 2, 1, 25, 2, 354692.60, 1696283.20, '2024-10-22 10:22:20', '2024-10-22 10:22:20', NULL),
(71, 5, 4, 19, 7, 9614846.04, 9434397.47, '2024-10-22 10:22:28', '2024-10-22 10:22:28', NULL),
(72, 5, 1, 23, 1, 7862614.82, 6773793.06, '2024-10-22 10:22:28', '2024-10-22 10:22:28', NULL),
(73, 4, 9, 25, 5, 1325531.52, 5447448.50, '2024-10-22 10:22:28', '2024-10-22 10:22:28', NULL),
(74, 4, 9, 27, 6, 317965.41, 2614207.09, '2024-10-22 10:22:28', '2024-10-22 10:22:28', NULL),
(75, 2, 3, NULL, 3, 816118.40, 9168080.65, '2024-10-22 10:22:28', '2024-10-22 10:22:28', NULL),
(76, 3, 9, 23, 4, 3093217.33, 7282713.18, '2024-10-22 10:23:28', '2024-10-22 10:23:28', NULL),
(77, 4, 6, 27, 3, 9426918.67, 7767979.94, '2024-10-22 10:23:28', '2024-10-22 10:23:28', NULL),
(78, 2, 7, 22, 3, 6946946.68, 1212195.46, '2024-10-22 10:23:28', '2024-10-22 10:23:28', NULL),
(79, 1, 1, NULL, 3, 7298537.42, 7642739.03, '2024-10-22 10:23:28', '2024-10-22 10:23:28', NULL),
(80, 4, 3, NULL, 10, 2328155.77, 4330621.11, '2024-10-22 10:23:28', '2024-10-22 10:23:28', NULL),
(81, 4, 10, 18, 5, 658542.42, 1873194.17, '2024-10-22 10:30:03', '2024-10-22 10:30:03', NULL),
(82, 3, 3, 26, 2, 2690091.49, 6878209.87, '2024-10-22 10:30:03', '2024-10-22 10:30:03', NULL),
(83, 4, 10, NULL, 5, 5963104.64, 9962076.05, '2024-10-22 10:30:03', '2024-10-22 10:30:03', NULL),
(84, 4, 7, NULL, 8, 8299162.87, 3574034.01, '2024-10-22 10:30:03', '2024-10-22 10:30:03', NULL),
(85, 5, 6, 18, 10, 1581944.27, 9552859.97, '2024-10-22 10:30:03', '2024-10-22 10:30:03', NULL),
(86, 3, 10, 27, 7, 4241451.09, 6468835.34, '2024-10-22 10:31:35', '2024-10-22 10:31:35', NULL),
(87, 2, 2, 25, 7, 5596932.86, 212583.30, '2024-10-22 10:31:35', '2024-10-22 10:31:35', NULL),
(88, 5, 8, NULL, 5, 6828771.97, 6191389.15, '2024-10-22 10:31:35', '2024-10-22 10:31:35', NULL),
(89, 2, 1, NULL, 7, 5344430.18, 6030479.42, '2024-10-22 10:31:35', '2024-10-22 10:31:35', NULL),
(90, 4, 6, NULL, 6, 6313123.29, 2021571.14, '2024-10-22 10:31:35', '2024-10-22 10:31:35', NULL),
(91, 3, 7, NULL, 5, 5617500.54, 4943831.41, '2024-10-22 10:32:42', '2024-10-22 10:32:42', NULL),
(92, 4, 10, NULL, 7, 4525412.45, 8735472.09, '2024-10-22 10:32:42', '2024-10-22 10:32:42', NULL),
(93, 5, 5, 21, 10, 4133605.57, 8065080.05, '2024-10-22 10:32:42', '2024-10-22 10:32:42', NULL),
(94, 3, 9, NULL, 1, 2129934.04, 624085.23, '2024-10-22 10:32:42', '2024-10-22 10:32:42', NULL),
(95, 4, 2, NULL, 5, 8923141.65, 875202.52, '2024-10-22 10:32:42', '2024-10-22 10:32:42', NULL),
(96, 2, 5, NULL, 8, 6759526.65, 4930404.82, '2024-10-22 10:34:29', '2024-10-22 10:34:29', NULL),
(97, 1, 6, NULL, 5, 2810495.36, 4859046.92, '2024-10-22 10:34:29', '2024-10-22 10:34:29', NULL),
(98, 1, 1, 24, 10, 5689642.32, 107035.76, '2024-10-22 10:34:29', '2024-10-22 10:34:29', NULL),
(99, 4, 1, NULL, 7, 9330194.97, 7325717.85, '2024-10-22 10:34:29', '2024-10-22 10:34:29', NULL),
(100, 2, 8, NULL, 1, 3809334.24, 921957.12, '2024-10-22 10:34:29', '2024-10-22 10:34:29', NULL),
(101, 5, 1, NULL, 1, 9129725.13, 9540361.28, '2024-10-22 10:36:28', '2024-10-22 10:36:28', NULL),
(102, 2, 4, NULL, 6, 5512622.72, 5159220.95, '2024-10-22 10:36:28', '2024-10-22 10:36:28', NULL),
(103, 3, 3, 21, 6, 4832019.25, 6714690.41, '2024-10-22 10:36:28', '2024-10-22 10:36:28', NULL),
(104, 1, 6, 21, 10, 4827739.09, 8250231.66, '2024-10-22 10:36:28', '2024-10-22 10:36:28', NULL),
(105, 1, 4, NULL, 9, 9904213.02, 2694296.27, '2024-10-22 10:36:28', '2024-10-22 10:36:28', NULL),
(106, 2, 9, NULL, 2, 3071029.45, 1661610.51, '2024-10-22 10:37:31', '2024-10-22 10:37:31', NULL),
(107, 1, 10, NULL, 1, 4410824.20, 3881832.04, '2024-10-22 10:37:31', '2024-10-22 10:37:31', NULL),
(108, 5, 5, 27, 2, 9588376.37, 8395646.63, '2024-10-22 10:37:31', '2024-10-22 10:37:31', NULL),
(109, 4, 6, 27, 4, 3605356.65, 2041244.27, '2024-10-22 10:37:31', '2024-10-22 10:37:31', NULL),
(110, 1, 9, 26, 1, 1176597.63, 9296442.48, '2024-10-22 10:37:31', '2024-10-22 10:37:31', NULL),
(111, 1, 5, NULL, 2, 6768376.22, 9704831.55, '2024-10-22 10:38:47', '2024-10-22 10:38:47', NULL),
(112, 3, 7, NULL, 4, 4969707.16, 2009276.79, '2024-10-22 10:38:47', '2024-10-22 10:38:47', NULL),
(113, 4, 3, NULL, 5, 8879711.37, 6542902.01, '2024-10-22 10:38:47', '2024-10-22 10:38:47', NULL),
(114, 4, 1, 20, 8, 9949070.73, 8323601.37, '2024-10-22 10:38:47', '2024-10-22 10:38:47', NULL),
(115, 3, 7, 22, 8, 6864369.76, 9509097.61, '2024-10-22 10:38:47', '2024-10-22 10:38:47', NULL),
(116, 4, 3, 18, 6, 7020544.38, 6872479.66, '2024-10-22 10:39:25', '2024-10-22 10:39:25', NULL),
(117, 1, 2, NULL, 10, 9675666.08, 159943.94, '2024-10-22 10:39:25', '2024-10-22 10:39:25', NULL),
(118, 4, 3, 23, 3, 5797012.50, 4873422.34, '2024-10-22 10:39:25', '2024-10-22 10:39:25', NULL),
(119, 5, 1, NULL, 2, 2403421.55, 4010259.43, '2024-10-22 10:39:25', '2024-10-22 10:39:25', NULL),
(120, 1, 3, NULL, 1, 8730832.64, 4403746.74, '2024-10-22 10:39:25', '2024-10-22 10:39:25', NULL);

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
(5, 'Giày leo núi', NULL, NULL),
(6, 'Giày chạy bộ', NULL, NULL),
(7, 'Giày đá bóng', NULL, NULL),
(8, 'Giày thời trang', NULL, NULL),
(9, 'Giày bóng rổ', NULL, NULL),
(10, 'Giày leo núi', NULL, NULL),
(11, 'Giày chạy bộ', NULL, NULL),
(12, 'Giày đá bóng', NULL, NULL),
(13, 'Giày thời trang', NULL, NULL),
(14, 'Giày bóng rổ', NULL, NULL),
(15, 'Giày leo núi', NULL, NULL),
(16, 'Giày chạy bộ', NULL, NULL),
(17, 'Giày đá bóng', NULL, NULL),
(18, 'Giày thời trang', NULL, NULL),
(19, 'Giày bóng rổ', NULL, NULL),
(20, 'Giày leo núi', NULL, NULL),
(21, 'Giày chạy bộ', NULL, NULL),
(22, 'Giày đá bóng', NULL, NULL),
(23, 'Giày thời trang', NULL, NULL),
(24, 'Giày bóng rổ', NULL, NULL),
(25, 'Giày leo núi', NULL, NULL),
(26, 'Giày chạy bộ', NULL, NULL),
(27, 'Giày đá bóng', NULL, NULL),
(28, 'Giày thời trang', NULL, NULL),
(29, 'Giày bóng rổ', NULL, NULL),
(30, 'Giày leo núi', NULL, NULL),
(31, 'Giày chạy bộ', NULL, NULL),
(32, 'Giày đá bóng', NULL, NULL),
(33, 'Giày thời trang', NULL, NULL),
(34, 'Giày bóng rổ', NULL, NULL),
(35, 'Giày leo núi', NULL, NULL),
(36, 'Giày chạy bộ', NULL, NULL),
(37, 'Giày đá bóng', NULL, NULL),
(38, 'Giày thời trang', NULL, NULL),
(39, 'Giày bóng rổ', NULL, NULL),
(40, 'Giày leo núi', NULL, NULL),
(41, 'Giày chạy bộ', NULL, NULL),
(42, 'Giày đá bóng', NULL, NULL),
(43, 'Giày thời trang', NULL, NULL),
(44, 'Giày bóng rổ', NULL, NULL),
(45, 'Giày leo núi', NULL, NULL),
(46, 'Giày chạy bộ', NULL, NULL),
(47, 'Giày đá bóng', NULL, NULL),
(48, 'Giày thời trang', NULL, NULL),
(49, 'Giày bóng rổ', NULL, NULL),
(50, 'Giày leo núi', NULL, NULL),
(51, 'Giày chạy bộ', NULL, NULL),
(52, 'Giày đá bóng', NULL, NULL),
(53, 'Giày thời trang', NULL, NULL),
(54, 'Giày bóng rổ', NULL, NULL),
(55, 'Giày leo núi', NULL, NULL),
(56, 'Giày chạy bộ', NULL, NULL),
(57, 'Giày đá bóng', NULL, NULL),
(58, 'Giày thời trang', NULL, NULL),
(59, 'Giày bóng rổ', NULL, NULL),
(60, 'Giày leo núi', NULL, NULL),
(61, 'Giày chạy bộ', NULL, NULL),
(62, 'Giày đá bóng', NULL, NULL),
(63, 'Giày thời trang', NULL, NULL),
(64, 'Giày bóng rổ', NULL, NULL),
(65, 'Giày leo núi', NULL, NULL),
(66, 'Giày chạy bộ', NULL, NULL),
(67, 'Giày đá bóng', NULL, NULL),
(68, 'Giày thời trang', NULL, NULL),
(69, 'Giày bóng rổ', NULL, NULL),
(70, 'Giày leo núi', NULL, NULL),
(71, 'Giày chạy bộ', NULL, NULL),
(72, 'Giày đá bóng', NULL, NULL),
(73, 'Giày thời trang', NULL, NULL),
(74, 'Giày bóng rổ', NULL, NULL),
(75, 'Giày leo núi', NULL, NULL),
(76, 'Giày chạy bộ', NULL, NULL),
(77, 'Giày đá bóng', NULL, NULL),
(78, 'Giày thời trang', NULL, NULL),
(79, 'Giày bóng rổ', NULL, NULL),
(80, 'Giày leo núi', NULL, NULL),
(81, 'Giày chạy bộ', NULL, NULL),
(82, 'Giày đá bóng', NULL, NULL),
(83, 'Giày thời trang', NULL, NULL),
(84, 'Giày bóng rổ', NULL, NULL),
(85, 'Giày leo núi', NULL, NULL),
(86, 'Giày chạy bộ', NULL, NULL),
(87, 'Giày đá bóng', NULL, NULL),
(88, 'Giày thời trang', NULL, NULL),
(89, 'Giày bóng rổ', NULL, NULL),
(90, 'Giày leo núi', NULL, NULL),
(91, 'Giày chạy bộ', NULL, NULL),
(92, 'Giày đá bóng', NULL, NULL),
(93, 'Giày thời trang', NULL, NULL),
(94, 'Giày bóng rổ', NULL, NULL),
(95, 'Giày leo núi', NULL, NULL),
(96, 'Giày chạy bộ', NULL, NULL),
(97, 'Giày đá bóng', NULL, NULL),
(98, 'Giày thời trang', NULL, NULL),
(99, 'Giày bóng rổ', NULL, NULL),
(100, 'Giày leo núi', NULL, NULL),
(101, 'Giày chạy bộ', NULL, NULL),
(102, 'Giày đá bóng', NULL, NULL),
(103, 'Giày thời trang', NULL, NULL),
(104, 'Giày bóng rổ', NULL, NULL),
(105, 'Giày leo núi', NULL, NULL),
(106, 'Giày chạy bộ', NULL, NULL),
(107, 'Giày đá bóng', NULL, NULL),
(108, 'Giày thời trang', NULL, NULL),
(109, 'Giày bóng rổ', NULL, NULL),
(110, 'Giày leo núi', NULL, NULL),
(111, 'Giày chạy bộ', NULL, NULL),
(112, 'Giày đá bóng', NULL, NULL),
(113, 'Giày thời trang', NULL, NULL),
(114, 'Giày bóng rổ', NULL, NULL),
(115, 'Giày leo núi', NULL, NULL);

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
(10, 'Gray', '#808080'),
(11, 'Black', '#000000'),
(12, 'White', '#FFFFFF'),
(13, 'Red', '#FF0000'),
(14, 'Blue', '#0000FF'),
(15, 'Green', '#008000'),
(16, 'Yellow', '#FFFF00'),
(17, 'Orange', '#FFA500'),
(18, 'Purple', '#800080'),
(19, 'Pink', '#FFC0CB'),
(20, 'Gray', '#808080'),
(21, 'Black', '#000000'),
(22, 'White', '#FFFFFF'),
(23, 'Red', '#FF0000'),
(24, 'Blue', '#0000FF'),
(25, 'Green', '#008000'),
(26, 'Yellow', '#FFFF00'),
(27, 'Orange', '#FFA500'),
(28, 'Purple', '#800080'),
(29, 'Pink', '#FFC0CB'),
(30, 'Gray', '#808080'),
(31, 'Black', '#000000'),
(32, 'White', '#FFFFFF'),
(33, 'Red', '#FF0000'),
(34, 'Blue', '#0000FF'),
(35, 'Green', '#008000'),
(36, 'Yellow', '#FFFF00'),
(37, 'Orange', '#FFA500'),
(38, 'Purple', '#800080'),
(39, 'Pink', '#FFC0CB'),
(40, 'Gray', '#808080'),
(41, 'Black', '#000000'),
(42, 'White', '#FFFFFF'),
(43, 'Red', '#FF0000'),
(44, 'Blue', '#0000FF'),
(45, 'Green', '#008000'),
(46, 'Yellow', '#FFFF00'),
(47, 'Orange', '#FFA500'),
(48, 'Purple', '#800080'),
(49, 'Pink', '#FFC0CB'),
(50, 'Gray', '#808080'),
(51, 'Black', '#000000'),
(52, 'White', '#FFFFFF'),
(53, 'Red', '#FF0000'),
(54, 'Blue', '#0000FF'),
(55, 'Green', '#008000'),
(56, 'Yellow', '#FFFF00'),
(57, 'Orange', '#FFA500'),
(58, 'Purple', '#800080'),
(59, 'Pink', '#FFC0CB'),
(60, 'Gray', '#808080'),
(61, 'Black', '#000000'),
(62, 'White', '#FFFFFF'),
(63, 'Red', '#FF0000'),
(64, 'Blue', '#0000FF'),
(65, 'Green', '#008000'),
(66, 'Yellow', '#FFFF00'),
(67, 'Orange', '#FFA500'),
(68, 'Purple', '#800080'),
(69, 'Pink', '#FFC0CB'),
(70, 'Gray', '#808080'),
(71, 'Black', '#000000'),
(72, 'White', '#FFFFFF'),
(73, 'Red', '#FF0000'),
(74, 'Blue', '#0000FF'),
(75, 'Green', '#008000'),
(76, 'Yellow', '#FFFF00'),
(77, 'Orange', '#FFA500'),
(78, 'Purple', '#800080'),
(79, 'Pink', '#FFC0CB'),
(80, 'Gray', '#808080'),
(81, 'Black', '#000000'),
(82, 'White', '#FFFFFF'),
(83, 'Red', '#FF0000'),
(84, 'Blue', '#0000FF'),
(85, 'Green', '#008000'),
(86, 'Yellow', '#FFFF00'),
(87, 'Orange', '#FFA500'),
(88, 'Purple', '#800080'),
(89, 'Pink', '#FFC0CB'),
(90, 'Gray', '#808080'),
(91, 'Black', '#000000'),
(92, 'White', '#FFFFFF'),
(93, 'Red', '#FF0000'),
(94, 'Blue', '#0000FF'),
(95, 'Green', '#008000'),
(96, 'Yellow', '#FFFF00'),
(97, 'Orange', '#FFA500'),
(98, 'Purple', '#800080'),
(99, 'Pink', '#FFC0CB'),
(100, 'Gray', '#808080'),
(101, 'Black', '#000000'),
(102, 'White', '#FFFFFF'),
(103, 'Red', '#FF0000'),
(104, 'Blue', '#0000FF'),
(105, 'Green', '#008000'),
(106, 'Yellow', '#FFFF00'),
(107, 'Orange', '#FFA500'),
(108, 'Purple', '#800080'),
(109, 'Pink', '#FFC0CB'),
(110, 'Gray', '#808080'),
(111, 'Black', '#000000'),
(112, 'White', '#FFFFFF'),
(113, 'Red', '#FF0000'),
(114, 'Blue', '#0000FF'),
(115, 'Green', '#008000'),
(116, 'Yellow', '#FFFF00'),
(117, 'Orange', '#FFA500'),
(118, 'Purple', '#800080'),
(119, 'Pink', '#FFC0CB'),
(120, 'Gray', '#808080'),
(121, 'Black', '#000000'),
(122, 'White', '#FFFFFF'),
(123, 'Red', '#FF0000'),
(124, 'Blue', '#0000FF'),
(125, 'Green', '#008000'),
(126, 'Yellow', '#FFFF00'),
(127, 'Orange', '#FFA500'),
(128, 'Purple', '#800080'),
(129, 'Pink', '#FFC0CB'),
(130, 'Gray', '#808080'),
(131, 'Black', '#000000'),
(132, 'White', '#FFFFFF'),
(133, 'Red', '#FF0000'),
(134, 'Blue', '#0000FF'),
(135, 'Green', '#008000'),
(136, 'Yellow', '#FFFF00'),
(137, 'Orange', '#FFA500'),
(138, 'Purple', '#800080'),
(139, 'Pink', '#FFC0CB'),
(140, 'Gray', '#808080'),
(141, 'Black', '#000000'),
(142, 'White', '#FFFFFF'),
(143, 'Red', '#FF0000'),
(144, 'Blue', '#0000FF'),
(145, 'Green', '#008000'),
(146, 'Yellow', '#FFFF00'),
(147, 'Orange', '#FFA500'),
(148, 'Purple', '#800080'),
(149, 'Pink', '#FFC0CB'),
(150, 'Gray', '#808080'),
(151, 'Black', '#000000'),
(152, 'White', '#FFFFFF'),
(153, 'Red', '#FF0000'),
(154, 'Blue', '#0000FF'),
(155, 'Green', '#008000'),
(156, 'Yellow', '#FFFF00'),
(157, 'Orange', '#FFA500'),
(158, 'Purple', '#800080'),
(159, 'Pink', '#FFC0CB'),
(160, 'Gray', '#808080'),
(161, 'Black', '#000000'),
(162, 'White', '#FFFFFF'),
(163, 'Red', '#FF0000'),
(164, 'Blue', '#0000FF'),
(165, 'Green', '#008000'),
(166, 'Yellow', '#FFFF00'),
(167, 'Orange', '#FFA500'),
(168, 'Purple', '#800080'),
(169, 'Pink', '#FFC0CB'),
(170, 'Gray', '#808080'),
(171, 'Black', '#000000'),
(172, 'White', '#FFFFFF'),
(173, 'Red', '#FF0000'),
(174, 'Blue', '#0000FF'),
(175, 'Green', '#008000'),
(176, 'Yellow', '#FFFF00'),
(177, 'Orange', '#FFA500'),
(178, 'Purple', '#800080'),
(179, 'Pink', '#FFC0CB'),
(180, 'Gray', '#808080'),
(181, 'Black', '#000000'),
(182, 'White', '#FFFFFF'),
(183, 'Red', '#FF0000'),
(184, 'Blue', '#0000FF'),
(185, 'Green', '#008000'),
(186, 'Yellow', '#FFFF00'),
(187, 'Orange', '#FFA500'),
(188, 'Purple', '#800080'),
(189, 'Pink', '#FFC0CB'),
(190, 'Gray', '#808080'),
(191, 'Black', '#000000'),
(192, 'White', '#FFFFFF'),
(193, 'Red', '#FF0000'),
(194, 'Blue', '#0000FF'),
(195, 'Green', '#008000'),
(196, 'Yellow', '#FFFF00'),
(197, 'Orange', '#FFA500'),
(198, 'Purple', '#800080'),
(199, 'Pink', '#FFC0CB'),
(200, 'Gray', '#808080'),
(201, 'Black', '#000000'),
(202, 'White', '#FFFFFF'),
(203, 'Red', '#FF0000'),
(204, 'Blue', '#0000FF'),
(205, 'Green', '#008000'),
(206, 'Yellow', '#FFFF00'),
(207, 'Orange', '#FFA500'),
(208, 'Purple', '#800080'),
(209, 'Pink', '#FFC0CB'),
(210, 'Gray', '#808080'),
(211, 'Black', '#000000'),
(212, 'White', '#FFFFFF'),
(213, 'Red', '#FF0000'),
(214, 'Blue', '#0000FF'),
(215, 'Green', '#008000'),
(216, 'Yellow', '#FFFF00'),
(217, 'Orange', '#FFA500'),
(218, 'Purple', '#800080'),
(219, 'Pink', '#FFC0CB'),
(220, 'Gray', '#808080'),
(221, 'Black', '#000000'),
(222, 'White', '#FFFFFF'),
(223, 'Red', '#FF0000'),
(224, 'Blue', '#0000FF'),
(225, 'Green', '#008000'),
(226, 'Yellow', '#FFFF00'),
(227, 'Orange', '#FFA500'),
(228, 'Purple', '#800080'),
(229, 'Pink', '#FFC0CB'),
(230, 'Gray', '#808080');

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
(10, 4, 6, '2024-10-22 10:04:04', '2024-10-22 10:04:04'),
(11, 1, 2, '2024-10-22 10:05:38', '2024-10-22 10:05:38'),
(12, 5, 10, '2024-10-22 10:05:38', '2024-10-22 10:05:38'),
(13, 5, 8, '2024-10-22 10:05:38', '2024-10-22 10:05:38'),
(14, 4, 10, '2024-10-22 10:05:38', '2024-10-22 10:05:38'),
(15, 5, 9, '2024-10-22 10:05:38', '2024-10-22 10:05:38'),
(16, 1, 10, '2024-10-22 10:05:38', '2024-10-22 10:05:38'),
(17, 1, 6, '2024-10-22 10:05:38', '2024-10-22 10:05:38'),
(18, 4, 6, '2024-10-22 10:05:38', '2024-10-22 10:05:38'),
(19, 4, 7, '2024-10-22 10:05:38', '2024-10-22 10:05:38'),
(20, 3, 8, '2024-10-22 10:05:38', '2024-10-22 10:05:38'),
(21, 1, 5, '2024-10-22 10:06:16', '2024-10-22 10:06:16'),
(22, 1, 9, '2024-10-22 10:06:16', '2024-10-22 10:06:16'),
(23, 5, 4, '2024-10-22 10:06:16', '2024-10-22 10:06:16'),
(24, 4, 10, '2024-10-22 10:06:16', '2024-10-22 10:06:16'),
(25, 2, 10, '2024-10-22 10:06:16', '2024-10-22 10:06:16'),
(26, 2, 6, '2024-10-22 10:06:16', '2024-10-22 10:06:16'),
(27, 2, 6, '2024-10-22 10:06:16', '2024-10-22 10:06:16'),
(28, 3, 7, '2024-10-22 10:06:16', '2024-10-22 10:06:16'),
(29, 1, 1, '2024-10-22 10:06:16', '2024-10-22 10:06:16'),
(30, 1, 3, '2024-10-22 10:06:16', '2024-10-22 10:06:16'),
(31, 4, 2, '2024-10-22 10:10:08', '2024-10-22 10:10:08'),
(32, 3, 6, '2024-10-22 10:10:08', '2024-10-22 10:10:08'),
(33, 1, 6, '2024-10-22 10:10:08', '2024-10-22 10:10:08'),
(34, 2, 2, '2024-10-22 10:10:08', '2024-10-22 10:10:08'),
(35, 2, 6, '2024-10-22 10:10:08', '2024-10-22 10:10:08'),
(36, 5, 4, '2024-10-22 10:10:08', '2024-10-22 10:10:08'),
(37, 1, 8, '2024-10-22 10:10:08', '2024-10-22 10:10:08'),
(38, 1, 1, '2024-10-22 10:10:08', '2024-10-22 10:10:08'),
(39, 4, 10, '2024-10-22 10:10:08', '2024-10-22 10:10:08'),
(40, 1, 7, '2024-10-22 10:10:08', '2024-10-22 10:10:08'),
(41, 1, 9, '2024-10-22 10:12:44', '2024-10-22 10:12:44'),
(42, 3, 10, '2024-10-22 10:12:44', '2024-10-22 10:12:44'),
(43, 2, 3, '2024-10-22 10:12:44', '2024-10-22 10:12:44'),
(44, 4, 4, '2024-10-22 10:12:44', '2024-10-22 10:12:44'),
(45, 5, 3, '2024-10-22 10:12:44', '2024-10-22 10:12:44'),
(46, 5, 6, '2024-10-22 10:12:44', '2024-10-22 10:12:44'),
(47, 4, 4, '2024-10-22 10:12:44', '2024-10-22 10:12:44'),
(48, 3, 3, '2024-10-22 10:12:44', '2024-10-22 10:12:44'),
(49, 5, 10, '2024-10-22 10:12:44', '2024-10-22 10:12:44'),
(50, 2, 3, '2024-10-22 10:12:44', '2024-10-22 10:12:44'),
(51, 2, 6, '2024-10-22 10:14:29', '2024-10-22 10:14:29'),
(52, 2, 9, '2024-10-22 10:14:29', '2024-10-22 10:14:29'),
(53, 1, 1, '2024-10-22 10:14:29', '2024-10-22 10:14:29'),
(54, 5, 6, '2024-10-22 10:14:29', '2024-10-22 10:14:29'),
(55, 2, 10, '2024-10-22 10:14:29', '2024-10-22 10:14:29'),
(56, 1, 7, '2024-10-22 10:14:29', '2024-10-22 10:14:29'),
(57, 5, 3, '2024-10-22 10:14:29', '2024-10-22 10:14:29'),
(58, 2, 6, '2024-10-22 10:14:29', '2024-10-22 10:14:29'),
(59, 2, 1, '2024-10-22 10:14:29', '2024-10-22 10:14:29'),
(60, 4, 8, '2024-10-22 10:14:29', '2024-10-22 10:14:29'),
(61, 5, 5, '2024-10-22 10:17:19', '2024-10-22 10:17:19'),
(62, 3, 4, '2024-10-22 10:17:19', '2024-10-22 10:17:19'),
(63, 4, 7, '2024-10-22 10:17:19', '2024-10-22 10:17:19'),
(64, 3, 1, '2024-10-22 10:17:19', '2024-10-22 10:17:19'),
(65, 1, 9, '2024-10-22 10:17:19', '2024-10-22 10:17:19'),
(66, 5, 6, '2024-10-22 10:17:19', '2024-10-22 10:17:19'),
(67, 1, 4, '2024-10-22 10:17:19', '2024-10-22 10:17:19'),
(68, 4, 6, '2024-10-22 10:17:19', '2024-10-22 10:17:19'),
(69, 3, 8, '2024-10-22 10:17:19', '2024-10-22 10:17:19'),
(70, 3, 4, '2024-10-22 10:17:19', '2024-10-22 10:17:19'),
(71, 3, 8, '2024-10-22 10:18:54', '2024-10-22 10:18:54'),
(72, 5, 3, '2024-10-22 10:18:54', '2024-10-22 10:18:54'),
(73, 1, 1, '2024-10-22 10:18:54', '2024-10-22 10:18:54'),
(74, 3, 5, '2024-10-22 10:18:54', '2024-10-22 10:18:54'),
(75, 2, 3, '2024-10-22 10:18:54', '2024-10-22 10:18:54'),
(76, 1, 9, '2024-10-22 10:18:54', '2024-10-22 10:18:54'),
(77, 4, 4, '2024-10-22 10:18:54', '2024-10-22 10:18:54'),
(78, 1, 8, '2024-10-22 10:18:54', '2024-10-22 10:18:54'),
(79, 4, 1, '2024-10-22 10:18:54', '2024-10-22 10:18:54'),
(80, 5, 10, '2024-10-22 10:18:54', '2024-10-22 10:18:54'),
(81, 1, 1, '2024-10-22 10:21:02', '2024-10-22 10:21:02'),
(82, 2, 9, '2024-10-22 10:21:02', '2024-10-22 10:21:02'),
(83, 3, 8, '2024-10-22 10:21:02', '2024-10-22 10:21:02'),
(84, 1, 3, '2024-10-22 10:21:02', '2024-10-22 10:21:02'),
(85, 1, 9, '2024-10-22 10:21:02', '2024-10-22 10:21:02'),
(86, 2, 1, '2024-10-22 10:21:02', '2024-10-22 10:21:02'),
(87, 5, 10, '2024-10-22 10:21:02', '2024-10-22 10:21:02'),
(88, 1, 3, '2024-10-22 10:21:02', '2024-10-22 10:21:02'),
(89, 5, 4, '2024-10-22 10:21:02', '2024-10-22 10:21:02'),
(90, 3, 8, '2024-10-22 10:21:02', '2024-10-22 10:21:02'),
(91, 2, 10, '2024-10-22 10:21:22', '2024-10-22 10:21:22'),
(92, 3, 7, '2024-10-22 10:21:22', '2024-10-22 10:21:22'),
(93, 1, 3, '2024-10-22 10:21:22', '2024-10-22 10:21:22'),
(94, 2, 3, '2024-10-22 10:21:22', '2024-10-22 10:21:22'),
(95, 1, 8, '2024-10-22 10:21:22', '2024-10-22 10:21:22'),
(96, 1, 6, '2024-10-22 10:21:22', '2024-10-22 10:21:22'),
(97, 5, 9, '2024-10-22 10:21:22', '2024-10-22 10:21:22'),
(98, 5, 2, '2024-10-22 10:21:22', '2024-10-22 10:21:22'),
(99, 2, 7, '2024-10-22 10:21:22', '2024-10-22 10:21:22'),
(100, 2, 4, '2024-10-22 10:21:22', '2024-10-22 10:21:22'),
(101, 5, 4, '2024-10-22 10:21:39', '2024-10-22 10:21:39'),
(102, 4, 8, '2024-10-22 10:21:39', '2024-10-22 10:21:39'),
(103, 3, 2, '2024-10-22 10:21:39', '2024-10-22 10:21:39'),
(104, 4, 5, '2024-10-22 10:21:39', '2024-10-22 10:21:39'),
(105, 1, 8, '2024-10-22 10:21:39', '2024-10-22 10:21:39'),
(106, 4, 6, '2024-10-22 10:21:39', '2024-10-22 10:21:39'),
(107, 4, 6, '2024-10-22 10:21:39', '2024-10-22 10:21:39'),
(108, 3, 10, '2024-10-22 10:21:39', '2024-10-22 10:21:39'),
(109, 5, 1, '2024-10-22 10:21:39', '2024-10-22 10:21:39'),
(110, 1, 8, '2024-10-22 10:21:39', '2024-10-22 10:21:39'),
(111, 3, 5, '2024-10-22 10:22:20', '2024-10-22 10:22:20'),
(112, 2, 7, '2024-10-22 10:22:20', '2024-10-22 10:22:20'),
(113, 1, 8, '2024-10-22 10:22:20', '2024-10-22 10:22:20'),
(114, 5, 9, '2024-10-22 10:22:20', '2024-10-22 10:22:20'),
(115, 2, 3, '2024-10-22 10:22:20', '2024-10-22 10:22:20'),
(116, 1, 6, '2024-10-22 10:22:20', '2024-10-22 10:22:20'),
(117, 2, 10, '2024-10-22 10:22:20', '2024-10-22 10:22:20'),
(118, 1, 1, '2024-10-22 10:22:20', '2024-10-22 10:22:20'),
(119, 5, 5, '2024-10-22 10:22:20', '2024-10-22 10:22:20'),
(120, 4, 4, '2024-10-22 10:22:20', '2024-10-22 10:22:20'),
(121, 1, 2, '2024-10-22 10:22:28', '2024-10-22 10:22:28'),
(122, 5, 5, '2024-10-22 10:22:28', '2024-10-22 10:22:28'),
(123, 2, 10, '2024-10-22 10:22:28', '2024-10-22 10:22:28'),
(124, 1, 4, '2024-10-22 10:22:28', '2024-10-22 10:22:28'),
(125, 1, 4, '2024-10-22 10:22:28', '2024-10-22 10:22:28'),
(126, 2, 4, '2024-10-22 10:22:28', '2024-10-22 10:22:28'),
(127, 4, 10, '2024-10-22 10:22:28', '2024-10-22 10:22:28'),
(128, 4, 4, '2024-10-22 10:22:28', '2024-10-22 10:22:28'),
(129, 3, 4, '2024-10-22 10:22:28', '2024-10-22 10:22:28'),
(130, 2, 5, '2024-10-22 10:22:28', '2024-10-22 10:22:28'),
(131, 2, 1, '2024-10-22 10:23:28', '2024-10-22 10:23:28'),
(132, 1, 10, '2024-10-22 10:23:28', '2024-10-22 10:23:28'),
(133, 4, 6, '2024-10-22 10:23:28', '2024-10-22 10:23:28'),
(134, 4, 6, '2024-10-22 10:23:28', '2024-10-22 10:23:28'),
(135, 3, 1, '2024-10-22 10:23:28', '2024-10-22 10:23:28'),
(136, 2, 2, '2024-10-22 10:23:28', '2024-10-22 10:23:28'),
(137, 5, 10, '2024-10-22 10:23:28', '2024-10-22 10:23:28'),
(138, 3, 10, '2024-10-22 10:23:28', '2024-10-22 10:23:28'),
(139, 2, 2, '2024-10-22 10:23:28', '2024-10-22 10:23:28'),
(140, 1, 6, '2024-10-22 10:23:28', '2024-10-22 10:23:28'),
(141, 4, 4, '2024-10-22 10:30:03', '2024-10-22 10:30:03'),
(142, 4, 1, '2024-10-22 10:30:03', '2024-10-22 10:30:03'),
(143, 3, 3, '2024-10-22 10:30:03', '2024-10-22 10:30:03'),
(144, 2, 10, '2024-10-22 10:30:03', '2024-10-22 10:30:03'),
(145, 4, 10, '2024-10-22 10:30:03', '2024-10-22 10:30:03'),
(146, 2, 7, '2024-10-22 10:30:03', '2024-10-22 10:30:03'),
(147, 3, 4, '2024-10-22 10:30:03', '2024-10-22 10:30:03'),
(148, 2, 9, '2024-10-22 10:30:03', '2024-10-22 10:30:03'),
(149, 4, 10, '2024-10-22 10:30:03', '2024-10-22 10:30:03'),
(150, 2, 6, '2024-10-22 10:30:03', '2024-10-22 10:30:03'),
(151, 5, 1, '2024-10-22 10:31:35', '2024-10-22 10:31:35'),
(152, 5, 7, '2024-10-22 10:31:35', '2024-10-22 10:31:35'),
(153, 5, 9, '2024-10-22 10:31:35', '2024-10-22 10:31:35'),
(154, 1, 5, '2024-10-22 10:31:35', '2024-10-22 10:31:35'),
(155, 2, 4, '2024-10-22 10:31:35', '2024-10-22 10:31:35'),
(156, 4, 9, '2024-10-22 10:31:35', '2024-10-22 10:31:35'),
(157, 3, 3, '2024-10-22 10:31:35', '2024-10-22 10:31:35'),
(158, 1, 4, '2024-10-22 10:31:35', '2024-10-22 10:31:35'),
(159, 1, 2, '2024-10-22 10:31:35', '2024-10-22 10:31:35'),
(160, 2, 5, '2024-10-22 10:31:35', '2024-10-22 10:31:35'),
(161, 3, 2, '2024-10-22 10:32:42', '2024-10-22 10:32:42'),
(162, 2, 2, '2024-10-22 10:32:42', '2024-10-22 10:32:42'),
(163, 4, 7, '2024-10-22 10:32:42', '2024-10-22 10:32:42'),
(164, 5, 10, '2024-10-22 10:32:42', '2024-10-22 10:32:42'),
(165, 3, 5, '2024-10-22 10:32:42', '2024-10-22 10:32:42'),
(166, 2, 1, '2024-10-22 10:32:42', '2024-10-22 10:32:42'),
(167, 3, 7, '2024-10-22 10:32:42', '2024-10-22 10:32:42'),
(168, 2, 4, '2024-10-22 10:32:42', '2024-10-22 10:32:42'),
(169, 1, 3, '2024-10-22 10:32:42', '2024-10-22 10:32:42'),
(170, 4, 9, '2024-10-22 10:32:42', '2024-10-22 10:32:42'),
(171, 4, 9, '2024-10-22 10:34:29', '2024-10-22 10:34:29'),
(172, 2, 1, '2024-10-22 10:34:29', '2024-10-22 10:34:29'),
(173, 3, 4, '2024-10-22 10:34:29', '2024-10-22 10:34:29'),
(174, 3, 1, '2024-10-22 10:34:29', '2024-10-22 10:34:29'),
(175, 5, 5, '2024-10-22 10:34:29', '2024-10-22 10:34:29'),
(176, 5, 5, '2024-10-22 10:34:29', '2024-10-22 10:34:29'),
(177, 5, 6, '2024-10-22 10:34:29', '2024-10-22 10:34:29'),
(178, 3, 3, '2024-10-22 10:34:29', '2024-10-22 10:34:29'),
(179, 2, 3, '2024-10-22 10:34:29', '2024-10-22 10:34:29'),
(180, 4, 10, '2024-10-22 10:34:29', '2024-10-22 10:34:29'),
(181, 2, 2, '2024-10-22 10:36:28', '2024-10-22 10:36:28'),
(182, 2, 3, '2024-10-22 10:36:28', '2024-10-22 10:36:28'),
(183, 4, 5, '2024-10-22 10:36:28', '2024-10-22 10:36:28'),
(184, 2, 1, '2024-10-22 10:36:28', '2024-10-22 10:36:28'),
(185, 1, 1, '2024-10-22 10:36:28', '2024-10-22 10:36:28'),
(186, 3, 7, '2024-10-22 10:36:28', '2024-10-22 10:36:28'),
(187, 2, 5, '2024-10-22 10:36:28', '2024-10-22 10:36:28'),
(188, 1, 8, '2024-10-22 10:36:28', '2024-10-22 10:36:28'),
(189, 5, 7, '2024-10-22 10:36:28', '2024-10-22 10:36:28'),
(190, 2, 5, '2024-10-22 10:36:28', '2024-10-22 10:36:28'),
(191, 1, 9, '2024-10-22 10:37:31', '2024-10-22 10:37:31'),
(192, 1, 1, '2024-10-22 10:37:31', '2024-10-22 10:37:31'),
(193, 1, 1, '2024-10-22 10:37:31', '2024-10-22 10:37:31'),
(194, 5, 6, '2024-10-22 10:37:31', '2024-10-22 10:37:31'),
(195, 2, 8, '2024-10-22 10:37:31', '2024-10-22 10:37:31'),
(196, 3, 4, '2024-10-22 10:37:31', '2024-10-22 10:37:31'),
(197, 3, 6, '2024-10-22 10:37:31', '2024-10-22 10:37:31'),
(198, 2, 4, '2024-10-22 10:37:31', '2024-10-22 10:37:31'),
(199, 4, 7, '2024-10-22 10:37:31', '2024-10-22 10:37:31'),
(200, 4, 2, '2024-10-22 10:37:31', '2024-10-22 10:37:31'),
(201, 5, 8, '2024-10-22 10:38:47', '2024-10-22 10:38:47'),
(202, 1, 5, '2024-10-22 10:38:47', '2024-10-22 10:38:47'),
(203, 1, 7, '2024-10-22 10:38:47', '2024-10-22 10:38:47'),
(204, 2, 2, '2024-10-22 10:38:47', '2024-10-22 10:38:47'),
(205, 2, 7, '2024-10-22 10:38:47', '2024-10-22 10:38:47'),
(206, 4, 10, '2024-10-22 10:38:47', '2024-10-22 10:38:47'),
(207, 2, 2, '2024-10-22 10:38:47', '2024-10-22 10:38:47'),
(208, 3, 10, '2024-10-22 10:38:47', '2024-10-22 10:38:47'),
(209, 3, 5, '2024-10-22 10:38:47', '2024-10-22 10:38:47'),
(210, 5, 2, '2024-10-22 10:38:47', '2024-10-22 10:38:47'),
(211, 3, 9, '2024-10-22 10:39:25', '2024-10-22 10:39:25'),
(212, 2, 5, '2024-10-22 10:39:25', '2024-10-22 10:39:25'),
(213, 2, 4, '2024-10-22 10:39:25', '2024-10-22 10:39:25'),
(214, 4, 3, '2024-10-22 10:39:25', '2024-10-22 10:39:25'),
(215, 5, 7, '2024-10-22 10:39:25', '2024-10-22 10:39:25'),
(216, 2, 1, '2024-10-22 10:39:25', '2024-10-22 10:39:25'),
(217, 4, 5, '2024-10-22 10:39:25', '2024-10-22 10:39:25'),
(218, 4, 3, '2024-10-22 10:39:25', '2024-10-22 10:39:25'),
(219, 1, 3, '2024-10-22 10:39:25', '2024-10-22 10:39:25'),
(220, 1, 1, '2024-10-22 10:39:25', '2024-10-22 10:39:25');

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
(10, 'https://via.placeholder.com/640x480.png/00dd99?text=products+necessitatibus', 'image', 3, '2024-10-22 10:04:04', '2024-10-22 10:04:04'),
(11, 'https://via.placeholder.com/640x480.png/00cc44?text=products+sit', 'image', 7, '2024-10-22 10:05:38', '2024-10-22 10:05:38'),
(12, 'https://via.placeholder.com/640x480.png/000099?text=products+ut', 'video', 9, '2024-10-22 10:05:38', '2024-10-22 10:05:38'),
(13, 'https://via.placeholder.com/640x480.png/00ddaa?text=products+unde', 'video', 4, '2024-10-22 10:05:38', '2024-10-22 10:05:38'),
(14, 'https://via.placeholder.com/640x480.png/001199?text=products+quasi', 'image', 1, '2024-10-22 10:05:38', '2024-10-22 10:05:38'),
(15, 'https://via.placeholder.com/640x480.png/005533?text=products+sint', 'video', 8, '2024-10-22 10:05:38', '2024-10-22 10:05:38'),
(16, 'https://via.placeholder.com/640x480.png/0099ee?text=products+ut', 'video', 6, '2024-10-22 10:05:38', '2024-10-22 10:05:38'),
(17, 'https://via.placeholder.com/640x480.png/00ee33?text=products+quibusdam', 'video', 6, '2024-10-22 10:05:38', '2024-10-22 10:05:38'),
(18, 'https://via.placeholder.com/640x480.png/00aa66?text=products+fugit', 'video', 5, '2024-10-22 10:05:38', '2024-10-22 10:05:38'),
(19, 'https://via.placeholder.com/640x480.png/00dddd?text=products+nisi', 'video', 9, '2024-10-22 10:05:38', '2024-10-22 10:05:38'),
(20, 'https://via.placeholder.com/640x480.png/00ff99?text=products+eos', 'image', 5, '2024-10-22 10:05:38', '2024-10-22 10:05:38'),
(21, 'https://via.placeholder.com/640x480.png/00ff77?text=products+non', 'image', 6, '2024-10-22 10:06:16', '2024-10-22 10:06:16'),
(22, 'https://via.placeholder.com/640x480.png/006633?text=products+laborum', 'image', 2, '2024-10-22 10:06:16', '2024-10-22 10:06:16'),
(23, 'https://via.placeholder.com/640x480.png/0077dd?text=products+necessitatibus', 'video', 7, '2024-10-22 10:06:16', '2024-10-22 10:06:16'),
(24, 'https://via.placeholder.com/640x480.png/008822?text=products+et', 'video', 1, '2024-10-22 10:06:16', '2024-10-22 10:06:16'),
(25, 'https://via.placeholder.com/640x480.png/00ff44?text=products+eveniet', 'image', 4, '2024-10-22 10:06:16', '2024-10-22 10:06:16'),
(26, 'https://via.placeholder.com/640x480.png/00cc33?text=products+illum', 'image', 5, '2024-10-22 10:06:16', '2024-10-22 10:06:16'),
(27, 'https://via.placeholder.com/640x480.png/003355?text=products+ipsum', 'image', 1, '2024-10-22 10:06:16', '2024-10-22 10:06:16'),
(28, 'https://via.placeholder.com/640x480.png/00ff44?text=products+sequi', 'image', 10, '2024-10-22 10:06:16', '2024-10-22 10:06:16'),
(29, 'https://via.placeholder.com/640x480.png/00cc66?text=products+nostrum', 'video', 2, '2024-10-22 10:06:16', '2024-10-22 10:06:16'),
(30, 'https://via.placeholder.com/640x480.png/002244?text=products+aspernatur', 'video', 4, '2024-10-22 10:06:16', '2024-10-22 10:06:16'),
(31, 'https://via.placeholder.com/640x480.png/0000ff?text=products+et', 'image', 5, '2024-10-22 10:10:08', '2024-10-22 10:10:08'),
(32, 'https://via.placeholder.com/640x480.png/00aa44?text=products+ipsa', 'image', 10, '2024-10-22 10:10:08', '2024-10-22 10:10:08'),
(33, 'https://via.placeholder.com/640x480.png/0088bb?text=products+voluptas', 'video', 2, '2024-10-22 10:10:08', '2024-10-22 10:10:08'),
(34, 'https://via.placeholder.com/640x480.png/00aa22?text=products+sit', 'video', 10, '2024-10-22 10:10:08', '2024-10-22 10:10:08'),
(35, 'https://via.placeholder.com/640x480.png/007755?text=products+exercitationem', 'video', 4, '2024-10-22 10:10:08', '2024-10-22 10:10:08'),
(36, 'https://via.placeholder.com/640x480.png/000044?text=products+provident', 'image', 6, '2024-10-22 10:10:08', '2024-10-22 10:10:08'),
(37, 'https://via.placeholder.com/640x480.png/00bbbb?text=products+natus', 'image', 9, '2024-10-22 10:10:08', '2024-10-22 10:10:08'),
(38, 'https://via.placeholder.com/640x480.png/0044ee?text=products+nihil', 'image', 10, '2024-10-22 10:10:08', '2024-10-22 10:10:08'),
(39, 'https://via.placeholder.com/640x480.png/000000?text=products+perferendis', 'video', 10, '2024-10-22 10:10:08', '2024-10-22 10:10:08'),
(40, 'https://via.placeholder.com/640x480.png/0000bb?text=products+illum', 'image', 6, '2024-10-22 10:10:08', '2024-10-22 10:10:08'),
(41, 'https://via.placeholder.com/640x480.png/00aa44?text=products+numquam', 'video', 2, '2024-10-22 10:12:44', '2024-10-22 10:12:44'),
(42, 'https://via.placeholder.com/640x480.png/0033ff?text=products+officiis', 'image', 9, '2024-10-22 10:12:44', '2024-10-22 10:12:44'),
(43, 'https://via.placeholder.com/640x480.png/00aa55?text=products+laudantium', 'video', 6, '2024-10-22 10:12:44', '2024-10-22 10:12:44'),
(44, 'https://via.placeholder.com/640x480.png/001166?text=products+eligendi', 'video', 3, '2024-10-22 10:12:44', '2024-10-22 10:12:44'),
(45, 'https://via.placeholder.com/640x480.png/00ddaa?text=products+vero', 'image', 9, '2024-10-22 10:12:44', '2024-10-22 10:12:44'),
(46, 'https://via.placeholder.com/640x480.png/0044ff?text=products+nisi', 'image', 8, '2024-10-22 10:12:44', '2024-10-22 10:12:44'),
(47, 'https://via.placeholder.com/640x480.png/0099dd?text=products+eligendi', 'image', 8, '2024-10-22 10:12:44', '2024-10-22 10:12:44'),
(48, 'https://via.placeholder.com/640x480.png/00cc88?text=products+qui', 'image', 9, '2024-10-22 10:12:44', '2024-10-22 10:12:44'),
(49, 'https://via.placeholder.com/640x480.png/0033ff?text=products+ut', 'image', 2, '2024-10-22 10:12:44', '2024-10-22 10:12:44'),
(50, 'https://via.placeholder.com/640x480.png/001199?text=products+sunt', 'video', 9, '2024-10-22 10:12:44', '2024-10-22 10:12:44'),
(51, 'https://via.placeholder.com/640x480.png/0000bb?text=products+commodi', 'image', 7, '2024-10-22 10:14:29', '2024-10-22 10:14:29'),
(52, 'https://via.placeholder.com/640x480.png/00cc22?text=products+vel', 'image', 6, '2024-10-22 10:14:29', '2024-10-22 10:14:29'),
(53, 'https://via.placeholder.com/640x480.png/0033ff?text=products+voluptas', 'image', 6, '2024-10-22 10:14:29', '2024-10-22 10:14:29'),
(54, 'https://via.placeholder.com/640x480.png/0044bb?text=products+officiis', 'image', 2, '2024-10-22 10:14:29', '2024-10-22 10:14:29'),
(55, 'https://via.placeholder.com/640x480.png/004466?text=products+molestiae', 'video', 9, '2024-10-22 10:14:29', '2024-10-22 10:14:29'),
(56, 'https://via.placeholder.com/640x480.png/0011cc?text=products+consequatur', 'image', 9, '2024-10-22 10:14:29', '2024-10-22 10:14:29'),
(57, 'https://via.placeholder.com/640x480.png/007777?text=products+non', 'image', 2, '2024-10-22 10:14:29', '2024-10-22 10:14:29'),
(58, 'https://via.placeholder.com/640x480.png/005533?text=products+labore', 'image', 2, '2024-10-22 10:14:29', '2024-10-22 10:14:29'),
(59, 'https://via.placeholder.com/640x480.png/003399?text=products+quaerat', 'image', 10, '2024-10-22 10:14:29', '2024-10-22 10:14:29'),
(60, 'https://via.placeholder.com/640x480.png/0044dd?text=products+ut', 'image', 5, '2024-10-22 10:14:29', '2024-10-22 10:14:29'),
(61, 'https://via.placeholder.com/640x480.png/0000aa?text=products+porro', 'image', 2, '2024-10-22 10:17:19', '2024-10-22 10:17:19'),
(62, 'https://via.placeholder.com/640x480.png/00bb55?text=products+eum', 'video', 3, '2024-10-22 10:17:19', '2024-10-22 10:17:19'),
(63, 'https://via.placeholder.com/640x480.png/005522?text=products+magni', 'image', 6, '2024-10-22 10:17:19', '2024-10-22 10:17:19'),
(64, 'https://via.placeholder.com/640x480.png/003388?text=products+et', 'video', 6, '2024-10-22 10:17:19', '2024-10-22 10:17:19'),
(65, 'https://via.placeholder.com/640x480.png/00bbff?text=products+officiis', 'image', 9, '2024-10-22 10:17:19', '2024-10-22 10:17:19'),
(66, 'https://via.placeholder.com/640x480.png/006677?text=products+velit', 'video', 4, '2024-10-22 10:17:19', '2024-10-22 10:17:19'),
(67, 'https://via.placeholder.com/640x480.png/0033aa?text=products+veniam', 'image', 10, '2024-10-22 10:17:19', '2024-10-22 10:17:19'),
(68, 'https://via.placeholder.com/640x480.png/007733?text=products+laborum', 'image', 2, '2024-10-22 10:17:19', '2024-10-22 10:17:19'),
(69, 'https://via.placeholder.com/640x480.png/00cc77?text=products+culpa', 'video', 7, '2024-10-22 10:17:19', '2024-10-22 10:17:19'),
(70, 'https://via.placeholder.com/640x480.png/00dd44?text=products+accusamus', 'video', 6, '2024-10-22 10:17:19', '2024-10-22 10:17:19'),
(71, 'https://via.placeholder.com/640x480.png/00ff88?text=products+animi', 'image', 1, '2024-10-22 10:18:54', '2024-10-22 10:18:54'),
(72, 'https://via.placeholder.com/640x480.png/0099dd?text=products+pariatur', 'image', 10, '2024-10-22 10:18:54', '2024-10-22 10:18:54'),
(73, 'https://via.placeholder.com/640x480.png/000011?text=products+laboriosam', 'video', 6, '2024-10-22 10:18:54', '2024-10-22 10:18:54'),
(74, 'https://via.placeholder.com/640x480.png/009955?text=products+est', 'video', 6, '2024-10-22 10:18:54', '2024-10-22 10:18:54'),
(75, 'https://via.placeholder.com/640x480.png/0066bb?text=products+provident', 'image', 6, '2024-10-22 10:18:54', '2024-10-22 10:18:54'),
(76, 'https://via.placeholder.com/640x480.png/00bb99?text=products+minus', 'video', 6, '2024-10-22 10:18:54', '2024-10-22 10:18:54'),
(77, 'https://via.placeholder.com/640x480.png/002233?text=products+veritatis', 'image', 9, '2024-10-22 10:18:54', '2024-10-22 10:18:54'),
(78, 'https://via.placeholder.com/640x480.png/009988?text=products+qui', 'image', 7, '2024-10-22 10:18:54', '2024-10-22 10:18:54'),
(79, 'https://via.placeholder.com/640x480.png/00ff44?text=products+fugiat', 'video', 1, '2024-10-22 10:18:54', '2024-10-22 10:18:54'),
(80, 'https://via.placeholder.com/640x480.png/001188?text=products+sed', 'video', 2, '2024-10-22 10:18:54', '2024-10-22 10:18:54'),
(81, 'https://via.placeholder.com/640x480.png/0033aa?text=products+ipsum', 'video', 7, '2024-10-22 10:21:02', '2024-10-22 10:21:02'),
(82, 'https://via.placeholder.com/640x480.png/0099dd?text=products+quas', 'video', 4, '2024-10-22 10:21:02', '2024-10-22 10:21:02'),
(83, 'https://via.placeholder.com/640x480.png/00bbff?text=products+cumque', 'image', 5, '2024-10-22 10:21:02', '2024-10-22 10:21:02'),
(84, 'https://via.placeholder.com/640x480.png/00aa77?text=products+quae', 'image', 3, '2024-10-22 10:21:02', '2024-10-22 10:21:02'),
(85, 'https://via.placeholder.com/640x480.png/002288?text=products+fugit', 'video', 8, '2024-10-22 10:21:02', '2024-10-22 10:21:02'),
(86, 'https://via.placeholder.com/640x480.png/000033?text=products+tempore', 'video', 5, '2024-10-22 10:21:02', '2024-10-22 10:21:02'),
(87, 'https://via.placeholder.com/640x480.png/00eeff?text=products+eligendi', 'image', 3, '2024-10-22 10:21:02', '2024-10-22 10:21:02'),
(88, 'https://via.placeholder.com/640x480.png/002244?text=products+molestiae', 'image', 9, '2024-10-22 10:21:02', '2024-10-22 10:21:02'),
(89, 'https://via.placeholder.com/640x480.png/0099bb?text=products+error', 'image', 8, '2024-10-22 10:21:02', '2024-10-22 10:21:02'),
(90, 'https://via.placeholder.com/640x480.png/0099ff?text=products+facere', 'video', 3, '2024-10-22 10:21:02', '2024-10-22 10:21:02'),
(91, 'https://via.placeholder.com/640x480.png/00eedd?text=products+praesentium', 'video', 3, '2024-10-22 10:21:22', '2024-10-22 10:21:22'),
(92, 'https://via.placeholder.com/640x480.png/004477?text=products+nihil', 'video', 10, '2024-10-22 10:21:22', '2024-10-22 10:21:22'),
(93, 'https://via.placeholder.com/640x480.png/00aa77?text=products+dolores', 'image', 4, '2024-10-22 10:21:22', '2024-10-22 10:21:22'),
(94, 'https://via.placeholder.com/640x480.png/00ff55?text=products+deleniti', 'image', 5, '2024-10-22 10:21:22', '2024-10-22 10:21:22'),
(95, 'https://via.placeholder.com/640x480.png/00ccee?text=products+voluptatem', 'image', 3, '2024-10-22 10:21:22', '2024-10-22 10:21:22'),
(96, 'https://via.placeholder.com/640x480.png/0011aa?text=products+atque', 'video', 2, '2024-10-22 10:21:22', '2024-10-22 10:21:22'),
(97, 'https://via.placeholder.com/640x480.png/00bb11?text=products+qui', 'video', 6, '2024-10-22 10:21:22', '2024-10-22 10:21:22'),
(98, 'https://via.placeholder.com/640x480.png/007722?text=products+ullam', 'video', 10, '2024-10-22 10:21:22', '2024-10-22 10:21:22'),
(99, 'https://via.placeholder.com/640x480.png/005588?text=products+debitis', 'image', 7, '2024-10-22 10:21:22', '2024-10-22 10:21:22'),
(100, 'https://via.placeholder.com/640x480.png/00aabb?text=products+autem', 'image', 9, '2024-10-22 10:21:22', '2024-10-22 10:21:22'),
(101, 'https://via.placeholder.com/640x480.png/00cc66?text=products+enim', 'video', 10, '2024-10-22 10:21:39', '2024-10-22 10:21:39'),
(102, 'https://via.placeholder.com/640x480.png/002211?text=products+perferendis', 'image', 6, '2024-10-22 10:21:39', '2024-10-22 10:21:39'),
(103, 'https://via.placeholder.com/640x480.png/008899?text=products+eius', 'video', 8, '2024-10-22 10:21:39', '2024-10-22 10:21:39'),
(104, 'https://via.placeholder.com/640x480.png/00aadd?text=products+dolore', 'video', 9, '2024-10-22 10:21:39', '2024-10-22 10:21:39'),
(105, 'https://via.placeholder.com/640x480.png/001155?text=products+dolorem', 'image', 9, '2024-10-22 10:21:39', '2024-10-22 10:21:39'),
(106, 'https://via.placeholder.com/640x480.png/007700?text=products+sint', 'image', 6, '2024-10-22 10:21:39', '2024-10-22 10:21:39'),
(107, 'https://via.placeholder.com/640x480.png/005588?text=products+voluptate', 'image', 2, '2024-10-22 10:21:39', '2024-10-22 10:21:39'),
(108, 'https://via.placeholder.com/640x480.png/002211?text=products+et', 'image', 2, '2024-10-22 10:21:39', '2024-10-22 10:21:39'),
(109, 'https://via.placeholder.com/640x480.png/004466?text=products+sunt', 'video', 5, '2024-10-22 10:21:39', '2024-10-22 10:21:39'),
(110, 'https://via.placeholder.com/640x480.png/009900?text=products+reprehenderit', 'image', 10, '2024-10-22 10:21:39', '2024-10-22 10:21:39'),
(111, 'https://via.placeholder.com/640x480.png/001122?text=products+quis', 'video', 9, '2024-10-22 10:22:20', '2024-10-22 10:22:20'),
(112, 'https://via.placeholder.com/640x480.png/00eebb?text=products+nihil', 'video', 9, '2024-10-22 10:22:20', '2024-10-22 10:22:20'),
(113, 'https://via.placeholder.com/640x480.png/005544?text=products+consectetur', 'image', 7, '2024-10-22 10:22:20', '2024-10-22 10:22:20'),
(114, 'https://via.placeholder.com/640x480.png/0066dd?text=products+sed', 'image', 4, '2024-10-22 10:22:20', '2024-10-22 10:22:20'),
(115, 'https://via.placeholder.com/640x480.png/006622?text=products+consequuntur', 'video', 4, '2024-10-22 10:22:20', '2024-10-22 10:22:20'),
(116, 'https://via.placeholder.com/640x480.png/001133?text=products+vel', 'video', 4, '2024-10-22 10:22:20', '2024-10-22 10:22:20'),
(117, 'https://via.placeholder.com/640x480.png/00cc44?text=products+eos', 'image', 3, '2024-10-22 10:22:20', '2024-10-22 10:22:20'),
(118, 'https://via.placeholder.com/640x480.png/00ffaa?text=products+quidem', 'image', 10, '2024-10-22 10:22:20', '2024-10-22 10:22:20'),
(119, 'https://via.placeholder.com/640x480.png/0088cc?text=products+voluptatem', 'image', 2, '2024-10-22 10:22:20', '2024-10-22 10:22:20'),
(120, 'https://via.placeholder.com/640x480.png/0044ff?text=products+aut', 'image', 6, '2024-10-22 10:22:20', '2024-10-22 10:22:20'),
(121, 'https://via.placeholder.com/640x480.png/00ddff?text=products+nobis', 'video', 1, '2024-10-22 10:22:28', '2024-10-22 10:22:28'),
(122, 'https://via.placeholder.com/640x480.png/00ddee?text=products+et', 'image', 8, '2024-10-22 10:22:28', '2024-10-22 10:22:28'),
(123, 'https://via.placeholder.com/640x480.png/00bb44?text=products+ducimus', 'video', 4, '2024-10-22 10:22:28', '2024-10-22 10:22:28'),
(124, 'https://via.placeholder.com/640x480.png/0033ff?text=products+consequatur', 'image', 7, '2024-10-22 10:22:28', '2024-10-22 10:22:28'),
(125, 'https://via.placeholder.com/640x480.png/001199?text=products+voluptatem', 'image', 10, '2024-10-22 10:22:28', '2024-10-22 10:22:28'),
(126, 'https://via.placeholder.com/640x480.png/00ff22?text=products+quidem', 'image', 3, '2024-10-22 10:22:28', '2024-10-22 10:22:28'),
(127, 'https://via.placeholder.com/640x480.png/00aaaa?text=products+eum', 'image', 4, '2024-10-22 10:22:28', '2024-10-22 10:22:28'),
(128, 'https://via.placeholder.com/640x480.png/00ee88?text=products+incidunt', 'image', 7, '2024-10-22 10:22:28', '2024-10-22 10:22:28'),
(129, 'https://via.placeholder.com/640x480.png/0055ee?text=products+sunt', 'image', 4, '2024-10-22 10:22:28', '2024-10-22 10:22:28'),
(130, 'https://via.placeholder.com/640x480.png/00ccaa?text=products+omnis', 'video', 8, '2024-10-22 10:22:28', '2024-10-22 10:22:28'),
(131, 'https://via.placeholder.com/640x480.png/008811?text=products+aspernatur', 'video', 9, '2024-10-22 10:23:28', '2024-10-22 10:23:28'),
(132, 'https://via.placeholder.com/640x480.png/007788?text=products+ut', 'image', 10, '2024-10-22 10:23:28', '2024-10-22 10:23:28'),
(133, 'https://via.placeholder.com/640x480.png/00aa66?text=products+ut', 'image', 10, '2024-10-22 10:23:28', '2024-10-22 10:23:28'),
(134, 'https://via.placeholder.com/640x480.png/00aa88?text=products+eos', 'image', 2, '2024-10-22 10:23:28', '2024-10-22 10:23:28'),
(135, 'https://via.placeholder.com/640x480.png/00ddff?text=products+dolore', 'video', 4, '2024-10-22 10:23:28', '2024-10-22 10:23:28'),
(136, 'https://via.placeholder.com/640x480.png/0066bb?text=products+quia', 'video', 7, '2024-10-22 10:23:28', '2024-10-22 10:23:28'),
(137, 'https://via.placeholder.com/640x480.png/0066ee?text=products+et', 'video', 9, '2024-10-22 10:23:28', '2024-10-22 10:23:28'),
(138, 'https://via.placeholder.com/640x480.png/0011ff?text=products+expedita', 'video', 5, '2024-10-22 10:23:28', '2024-10-22 10:23:28'),
(139, 'https://via.placeholder.com/640x480.png/00aabb?text=products+quia', 'image', 5, '2024-10-22 10:23:28', '2024-10-22 10:23:28'),
(140, 'https://via.placeholder.com/640x480.png/0044aa?text=products+similique', 'image', 8, '2024-10-22 10:23:28', '2024-10-22 10:23:28'),
(141, 'https://via.placeholder.com/640x480.png/00ffff?text=products+est', 'image', 6, '2024-10-22 10:30:03', '2024-10-22 10:30:03'),
(142, 'https://via.placeholder.com/640x480.png/006655?text=products+porro', 'video', 4, '2024-10-22 10:30:03', '2024-10-22 10:30:03'),
(143, 'https://via.placeholder.com/640x480.png/007733?text=products+quam', 'video', 2, '2024-10-22 10:30:03', '2024-10-22 10:30:03'),
(144, 'https://via.placeholder.com/640x480.png/007700?text=products+et', 'video', 8, '2024-10-22 10:30:03', '2024-10-22 10:30:03'),
(145, 'https://via.placeholder.com/640x480.png/0099ee?text=products+totam', 'video', 5, '2024-10-22 10:30:03', '2024-10-22 10:30:03'),
(146, 'https://via.placeholder.com/640x480.png/0044ee?text=products+consequuntur', 'image', 5, '2024-10-22 10:30:03', '2024-10-22 10:30:03'),
(147, 'https://via.placeholder.com/640x480.png/00ff00?text=products+dolor', 'image', 7, '2024-10-22 10:30:03', '2024-10-22 10:30:03'),
(148, 'https://via.placeholder.com/640x480.png/00ccdd?text=products+natus', 'video', 10, '2024-10-22 10:30:03', '2024-10-22 10:30:03'),
(149, 'https://via.placeholder.com/640x480.png/0022ff?text=products+delectus', 'image', 3, '2024-10-22 10:30:03', '2024-10-22 10:30:03'),
(150, 'https://via.placeholder.com/640x480.png/0000dd?text=products+non', 'image', 2, '2024-10-22 10:30:03', '2024-10-22 10:30:03'),
(151, 'https://via.placeholder.com/640x480.png/003300?text=products+vero', 'video', 3, '2024-10-22 10:31:35', '2024-10-22 10:31:35'),
(152, 'https://via.placeholder.com/640x480.png/00aa66?text=products+impedit', 'video', 4, '2024-10-22 10:31:35', '2024-10-22 10:31:35'),
(153, 'https://via.placeholder.com/640x480.png/00ddee?text=products+nostrum', 'image', 9, '2024-10-22 10:31:35', '2024-10-22 10:31:35'),
(154, 'https://via.placeholder.com/640x480.png/00ff00?text=products+dolor', 'image', 9, '2024-10-22 10:31:35', '2024-10-22 10:31:35'),
(155, 'https://via.placeholder.com/640x480.png/0044ee?text=products+qui', 'image', 2, '2024-10-22 10:31:35', '2024-10-22 10:31:35'),
(156, 'https://via.placeholder.com/640x480.png/0077dd?text=products+est', 'video', 3, '2024-10-22 10:31:35', '2024-10-22 10:31:35'),
(157, 'https://via.placeholder.com/640x480.png/0044aa?text=products+nihil', 'image', 9, '2024-10-22 10:31:35', '2024-10-22 10:31:35'),
(158, 'https://via.placeholder.com/640x480.png/000000?text=products+aliquid', 'image', 7, '2024-10-22 10:31:35', '2024-10-22 10:31:35'),
(159, 'https://via.placeholder.com/640x480.png/009900?text=products+similique', 'video', 3, '2024-10-22 10:31:35', '2024-10-22 10:31:35'),
(160, 'https://via.placeholder.com/640x480.png/007755?text=products+amet', 'video', 7, '2024-10-22 10:31:35', '2024-10-22 10:31:35'),
(161, 'https://via.placeholder.com/640x480.png/00ff11?text=products+perspiciatis', 'image', 2, '2024-10-22 10:32:42', '2024-10-22 10:32:42'),
(162, 'https://via.placeholder.com/640x480.png/00ee00?text=products+blanditiis', 'image', 2, '2024-10-22 10:32:42', '2024-10-22 10:32:42'),
(163, 'https://via.placeholder.com/640x480.png/00aa00?text=products+ut', 'video', 1, '2024-10-22 10:32:42', '2024-10-22 10:32:42'),
(164, 'https://via.placeholder.com/640x480.png/009966?text=products+est', 'video', 10, '2024-10-22 10:32:42', '2024-10-22 10:32:42'),
(165, 'https://via.placeholder.com/640x480.png/0044ff?text=products+autem', 'image', 3, '2024-10-22 10:32:42', '2024-10-22 10:32:42'),
(166, 'https://via.placeholder.com/640x480.png/005522?text=products+nihil', 'video', 3, '2024-10-22 10:32:42', '2024-10-22 10:32:42'),
(167, 'https://via.placeholder.com/640x480.png/0022cc?text=products+voluptas', 'video', 1, '2024-10-22 10:32:42', '2024-10-22 10:32:42'),
(168, 'https://via.placeholder.com/640x480.png/00dd44?text=products+voluptas', 'video', 5, '2024-10-22 10:32:42', '2024-10-22 10:32:42'),
(169, 'https://via.placeholder.com/640x480.png/005555?text=products+alias', 'video', 1, '2024-10-22 10:32:42', '2024-10-22 10:32:42'),
(170, 'https://via.placeholder.com/640x480.png/005588?text=products+vero', 'video', 4, '2024-10-22 10:32:42', '2024-10-22 10:32:42'),
(171, 'https://via.placeholder.com/640x480.png/000000?text=products+mollitia', 'video', 4, '2024-10-22 10:34:29', '2024-10-22 10:34:29'),
(172, 'https://via.placeholder.com/640x480.png/0033aa?text=products+non', 'image', 2, '2024-10-22 10:34:29', '2024-10-22 10:34:29'),
(173, 'https://via.placeholder.com/640x480.png/002277?text=products+quasi', 'image', 4, '2024-10-22 10:34:29', '2024-10-22 10:34:29'),
(174, 'https://via.placeholder.com/640x480.png/0055ff?text=products+ullam', 'video', 3, '2024-10-22 10:34:29', '2024-10-22 10:34:29'),
(175, 'https://via.placeholder.com/640x480.png/00ee44?text=products+fugiat', 'image', 2, '2024-10-22 10:34:29', '2024-10-22 10:34:29'),
(176, 'https://via.placeholder.com/640x480.png/00bb11?text=products+tenetur', 'image', 5, '2024-10-22 10:34:29', '2024-10-22 10:34:29'),
(177, 'https://via.placeholder.com/640x480.png/007788?text=products+aspernatur', 'image', 10, '2024-10-22 10:34:29', '2024-10-22 10:34:29'),
(178, 'https://via.placeholder.com/640x480.png/008800?text=products+aut', 'image', 9, '2024-10-22 10:34:29', '2024-10-22 10:34:29'),
(179, 'https://via.placeholder.com/640x480.png/009955?text=products+temporibus', 'video', 9, '2024-10-22 10:34:29', '2024-10-22 10:34:29'),
(180, 'https://via.placeholder.com/640x480.png/00ffbb?text=products+similique', 'video', 1, '2024-10-22 10:34:29', '2024-10-22 10:34:29'),
(181, 'https://via.placeholder.com/640x480.png/00ffdd?text=products+voluptatibus', 'video', 9, '2024-10-22 10:36:28', '2024-10-22 10:36:28'),
(182, 'https://via.placeholder.com/640x480.png/007777?text=products+consequatur', 'video', 7, '2024-10-22 10:36:28', '2024-10-22 10:36:28'),
(183, 'https://via.placeholder.com/640x480.png/004422?text=products+est', 'video', 5, '2024-10-22 10:36:28', '2024-10-22 10:36:28'),
(184, 'https://via.placeholder.com/640x480.png/008800?text=products+perspiciatis', 'video', 10, '2024-10-22 10:36:28', '2024-10-22 10:36:28'),
(185, 'https://via.placeholder.com/640x480.png/00dd99?text=products+occaecati', 'video', 1, '2024-10-22 10:36:28', '2024-10-22 10:36:28'),
(186, 'https://via.placeholder.com/640x480.png/003388?text=products+vitae', 'image', 1, '2024-10-22 10:36:28', '2024-10-22 10:36:28'),
(187, 'https://via.placeholder.com/640x480.png/00ccaa?text=products+beatae', 'image', 6, '2024-10-22 10:36:28', '2024-10-22 10:36:28'),
(188, 'https://via.placeholder.com/640x480.png/00cc11?text=products+explicabo', 'image', 10, '2024-10-22 10:36:28', '2024-10-22 10:36:28'),
(189, 'https://via.placeholder.com/640x480.png/00bb44?text=products+totam', 'video', 5, '2024-10-22 10:36:28', '2024-10-22 10:36:28'),
(190, 'https://via.placeholder.com/640x480.png/0077cc?text=products+vel', 'image', 6, '2024-10-22 10:36:28', '2024-10-22 10:36:28'),
(191, 'https://via.placeholder.com/640x480.png/00ff22?text=products+accusantium', 'image', 3, '2024-10-22 10:37:31', '2024-10-22 10:37:31'),
(192, 'https://via.placeholder.com/640x480.png/00aacc?text=products+temporibus', 'image', 8, '2024-10-22 10:37:31', '2024-10-22 10:37:31'),
(193, 'https://via.placeholder.com/640x480.png/004499?text=products+sit', 'video', 2, '2024-10-22 10:37:31', '2024-10-22 10:37:31'),
(194, 'https://via.placeholder.com/640x480.png/0077cc?text=products+non', 'image', 3, '2024-10-22 10:37:31', '2024-10-22 10:37:31'),
(195, 'https://via.placeholder.com/640x480.png/002200?text=products+distinctio', 'video', 4, '2024-10-22 10:37:31', '2024-10-22 10:37:31'),
(196, 'https://via.placeholder.com/640x480.png/00ee33?text=products+ut', 'video', 7, '2024-10-22 10:37:31', '2024-10-22 10:37:31'),
(197, 'https://via.placeholder.com/640x480.png/00bb99?text=products+voluptatibus', 'image', 9, '2024-10-22 10:37:31', '2024-10-22 10:37:31'),
(198, 'https://via.placeholder.com/640x480.png/00aa66?text=products+ut', 'image', 10, '2024-10-22 10:37:31', '2024-10-22 10:37:31'),
(199, 'https://via.placeholder.com/640x480.png/0044ff?text=products+deserunt', 'video', 6, '2024-10-22 10:37:31', '2024-10-22 10:37:31'),
(200, 'https://via.placeholder.com/640x480.png/00ffdd?text=products+nulla', 'image', 3, '2024-10-22 10:37:31', '2024-10-22 10:37:31'),
(201, 'https://via.placeholder.com/640x480.png/0077aa?text=products+omnis', 'image', 2, '2024-10-22 10:38:47', '2024-10-22 10:38:47'),
(202, 'https://via.placeholder.com/640x480.png/008899?text=products+qui', 'video', 10, '2024-10-22 10:38:47', '2024-10-22 10:38:47'),
(203, 'https://via.placeholder.com/640x480.png/003399?text=products+voluptatem', 'image', 5, '2024-10-22 10:38:47', '2024-10-22 10:38:47'),
(204, 'https://via.placeholder.com/640x480.png/009933?text=products+itaque', 'video', 3, '2024-10-22 10:38:47', '2024-10-22 10:38:47'),
(205, 'https://via.placeholder.com/640x480.png/004477?text=products+est', 'video', 4, '2024-10-22 10:38:47', '2024-10-22 10:38:47'),
(206, 'https://via.placeholder.com/640x480.png/00ccdd?text=products+perspiciatis', 'video', 6, '2024-10-22 10:38:47', '2024-10-22 10:38:47'),
(207, 'https://via.placeholder.com/640x480.png/0066aa?text=products+sint', 'video', 7, '2024-10-22 10:38:47', '2024-10-22 10:38:47'),
(208, 'https://via.placeholder.com/640x480.png/003311?text=products+quia', 'video', 10, '2024-10-22 10:38:47', '2024-10-22 10:38:47'),
(209, 'https://via.placeholder.com/640x480.png/0022cc?text=products+nisi', 'image', 5, '2024-10-22 10:38:47', '2024-10-22 10:38:47'),
(210, 'https://via.placeholder.com/640x480.png/0044ee?text=products+provident', 'image', 2, '2024-10-22 10:38:47', '2024-10-22 10:38:47'),
(211, 'https://via.placeholder.com/640x480.png/005599?text=products+enim', 'image', 5, '2024-10-22 10:39:25', '2024-10-22 10:39:25'),
(212, 'https://via.placeholder.com/640x480.png/007755?text=products+totam', 'video', 6, '2024-10-22 10:39:25', '2024-10-22 10:39:25'),
(213, 'https://via.placeholder.com/640x480.png/0099cc?text=products+voluptates', 'image', 1, '2024-10-22 10:39:25', '2024-10-22 10:39:25'),
(214, 'https://via.placeholder.com/640x480.png/0055aa?text=products+consequuntur', 'image', 8, '2024-10-22 10:39:25', '2024-10-22 10:39:25'),
(215, 'https://via.placeholder.com/640x480.png/00bb77?text=products+architecto', 'video', 1, '2024-10-22 10:39:25', '2024-10-22 10:39:25'),
(216, 'https://via.placeholder.com/640x480.png/00bb00?text=products+sequi', 'image', 3, '2024-10-22 10:39:25', '2024-10-22 10:39:25'),
(217, 'https://via.placeholder.com/640x480.png/0000dd?text=products+numquam', 'image', 5, '2024-10-22 10:39:25', '2024-10-22 10:39:25'),
(218, 'https://via.placeholder.com/640x480.png/0044ee?text=products+nobis', 'image', 8, '2024-10-22 10:39:25', '2024-10-22 10:39:25'),
(219, 'https://via.placeholder.com/640x480.png/007711?text=products+ad', 'image', 4, '2024-10-22 10:39:25', '2024-10-22 10:39:25'),
(220, 'https://via.placeholder.com/640x480.png/009944?text=products+officia', 'video', 3, '2024-10-22 10:39:25', '2024-10-22 10:39:25');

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
(10, 'Eligendi hic saepe quia. Et quibusdam eum ratione vel eveniet nesciunt. Excepturi et expedita neque laudantium. Qui qui ea necessitatibus nemo enim. Quo est omnis quia dignissimos non molestias ut. In magni illum eius id dicta.', NULL, NULL, 21, 5, '2024-10-22 10:06:16', '2024-10-22 10:06:16'),
(11, 'Ut sequi veniam deserunt quod et laborum aut. Aliquid praesentium fugiat accusantium nemo facere culpa ad. Omnis et in illo voluptas eum fugit nihil. Rem modi voluptate pariatur aliquid magnam.', NULL, 3, 27, 1, '2024-10-22 10:10:08', '2024-10-22 10:10:08'),
(12, 'Quia amet placeat tempora quae eveniet pariatur. Facilis perspiciatis odit est qui. Cum voluptate voluptatem sit molestiae. Nam beatae rerum sint commodi.', NULL, NULL, 19, 4, '2024-10-22 10:10:08', '2024-10-22 10:10:08'),
(13, 'Tenetur nesciunt eaque id quam. Modi magni et consectetur fugit consectetur ex. Architecto aut sit adipisci perspiciatis enim unde. Exercitationem odio nostrum nam quo. Voluptates similique cum corporis.', NULL, NULL, 18, 5, '2024-10-22 10:10:08', '2024-10-22 10:10:08'),
(14, 'Quod molestias dolores rerum autem. Iure consequatur illo est dolore nostrum. Iure iusto nesciunt qui eos. Ut fugit repellat et nihil qui natus nisi. Repellat voluptatem amet incidunt praesentium. Aut rem eos quidem rerum eum iure.', NULL, NULL, 25, 4, '2024-10-22 10:10:08', '2024-10-22 10:10:08'),
(15, 'Veritatis voluptates et quasi qui aspernatur dicta. Ducimus quis inventore distinctio architecto harum voluptatum. Rem eos blanditiis illum quam vero velit quaerat.', NULL, NULL, 21, 4, '2024-10-22 10:10:08', '2024-10-22 10:10:08'),
(16, 'Assumenda sed magni repudiandae qui. Commodi magnam similique suscipit hic maxime et. Error ut in voluptas.', NULL, 6, 24, 8, '2024-10-22 10:10:08', '2024-10-22 10:10:08'),
(17, 'Rem ut velit natus. Est rerum iure ullam ab dolorem ut. Quae at ut ipsum quos eum et dolor consequuntur. Suscipit eum ut ea nesciunt sed. Impedit aut et alias rerum ullam non natus necessitatibus.', NULL, NULL, 20, 7, '2024-10-22 10:10:08', '2024-10-22 10:10:08'),
(18, 'Non pariatur et nostrum modi recusandae magni. Aut perferendis fuga quia nihil. Optio quod ut consequuntur exercitationem hic facere qui. Facilis non dolores a minus amet vel libero ullam.', NULL, 4, 20, 9, '2024-10-22 10:10:08', '2024-10-22 10:10:08'),
(19, 'Et delectus sunt consequatur sed vel debitis consectetur. Rerum eum corrupti corporis fugit vero. Autem ex sit omnis deleniti quaerat ex non.', NULL, 2, 19, 1, '2024-10-22 10:10:08', '2024-10-22 10:10:08'),
(20, 'Laboriosam eos fugiat quod amet aut corrupti culpa. Officiis molestias ipsa dolor doloremque. A esse at aspernatur asperiores facere ab id.', NULL, 6, 19, 5, '2024-10-22 10:10:08', '2024-10-22 10:10:08'),
(21, 'Nulla ipsum deleniti voluptas nesciunt rerum corrupti. Harum adipisci voluptas dolor voluptatem.', NULL, 1, 22, 5, '2024-10-22 10:12:44', '2024-10-22 10:12:44'),
(22, 'Reiciendis illo est asperiores beatae architecto. Molestiae rerum aut quia non iste necessitatibus dolorum. Et id voluptatem ea vel consequatur veritatis debitis. Corrupti reprehenderit qui iusto eos eligendi.', NULL, 2, 24, 9, '2024-10-22 10:12:44', '2024-10-22 10:12:44'),
(23, 'Quo sunt consequatur voluptatem accusamus et sunt qui autem. Vero voluptatem et dignissimos eaque doloremque. Delectus expedita numquam dolore id officia officia sed. Cumque quis et sequi molestias nostrum at.', NULL, 4, 18, 4, '2024-10-22 10:12:44', '2024-10-22 10:12:44'),
(24, 'Quidem sit quo incidunt. In qui et qui aperiam. Excepturi commodi beatae est deserunt suscipit tempora possimus.', NULL, NULL, 21, 9, '2024-10-22 10:12:44', '2024-10-22 10:12:44'),
(25, 'Similique est non adipisci est. Accusantium unde sed cum consequatur. Praesentium et minima et ut. Velit unde praesentium ea nemo soluta dicta vel fuga. Sit reprehenderit quod sequi qui. Et fuga quia rem repellendus non quaerat quia.', NULL, NULL, 25, 3, '2024-10-22 10:12:44', '2024-10-22 10:12:44'),
(26, 'Veniam rerum perspiciatis omnis nisi distinctio incidunt. Vero est quo itaque omnis. Ipsam sapiente excepturi illum eveniet. Quis quia eveniet voluptate cumque. Qui rem recusandae aut optio est occaecati.', NULL, NULL, 20, 4, '2024-10-22 10:12:44', '2024-10-22 10:12:44'),
(27, 'Vel dolor aut dolores repudiandae ut et. Labore in impedit ut ut nihil. Deleniti amet ipsum sed sequi enim necessitatibus. Et dicta fugit tempora culpa saepe. Earum aut pariatur placeat id.', NULL, 7, 24, 10, '2024-10-22 10:12:44', '2024-10-22 10:12:44'),
(28, 'Consequatur dolorum animi ut voluptatem ullam id. Expedita beatae non quasi in eum eum est. Consequatur nihil nihil corrupti assumenda id ut. Minus cupiditate quo et beatae ex. Reprehenderit excepturi omnis id esse enim nisi.', NULL, NULL, 25, 2, '2024-10-22 10:12:44', '2024-10-22 10:12:44'),
(29, 'Debitis eos libero et et. Dolorum laboriosam deserunt minima quis pariatur repellat occaecati. Soluta est nam doloremque autem aut voluptatum.', NULL, NULL, 22, 10, '2024-10-22 10:12:44', '2024-10-22 10:12:44'),
(30, 'Voluptatibus eaque nostrum consequatur ea quibusdam. Rerum est sit in quas perspiciatis et ut. Beatae aspernatur sapiente harum officiis aliquam. Quaerat minus dolorum aut maiores. Magni et at dolorem qui.', NULL, 3, 18, 8, '2024-10-22 10:12:44', '2024-10-22 10:12:44'),
(31, 'In voluptatem omnis ut et. Accusamus est voluptatibus sed fuga repellat aut. Minima sint tempora eveniet minima. Ad sed rerum nam.', NULL, 7, 24, 9, '2024-10-22 10:14:29', '2024-10-22 10:14:29'),
(32, 'Repellendus vel qui nihil qui. Ab sunt quia molestias et voluptatum illum. Recusandae quo et quibusdam id.', NULL, 9, 26, 5, '2024-10-22 10:14:29', '2024-10-22 10:14:29'),
(33, 'Laudantium et qui minus. Recusandae voluptatem facilis labore earum odio laborum. Voluptas nam illum natus dolore magni fugiat non. Eaque placeat est odit sed dolorem eaque et.', NULL, NULL, 27, 5, '2024-10-22 10:14:29', '2024-10-22 10:14:29'),
(34, 'Iusto et officiis fugit vitae quae consequatur. Voluptatum repudiandae repellendus laborum voluptatem. Delectus neque qui itaque est occaecati et pariatur. Laborum officiis aut aut sint quia.', NULL, NULL, 22, 2, '2024-10-22 10:14:29', '2024-10-22 10:14:29'),
(35, 'Ut distinctio quibusdam sit deleniti qui ratione placeat itaque. Aspernatur quidem soluta non neque dolorem reiciendis. Veniam sit non veniam et illo. Sunt neque alias doloribus suscipit quae voluptate.', NULL, NULL, 23, 3, '2024-10-22 10:14:29', '2024-10-22 10:14:29'),
(36, 'Laudantium impedit voluptatem nostrum doloribus quod suscipit. Non aspernatur eum dolores sint qui. Voluptatum error molestiae ex illum autem dolor quia. Voluptate a voluptatem dolores. Praesentium vitae quis tempora hic nemo.', NULL, NULL, 21, 3, '2024-10-22 10:14:29', '2024-10-22 10:14:29'),
(37, 'Sint dolor omnis aut est qui. Porro harum voluptatem autem adipisci a. Incidunt incidunt itaque aut ea culpa fugit sit. Voluptas totam itaque aut et maxime veniam alias.', NULL, NULL, 24, 4, '2024-10-22 10:14:29', '2024-10-22 10:14:29'),
(38, 'Culpa sequi eligendi voluptatibus dolor quibusdam iste similique. Omnis ut ipsam repellendus quia sit. Pariatur consequatur nihil porro voluptates sint ea.', NULL, 6, 27, 8, '2024-10-22 10:14:29', '2024-10-22 10:14:29'),
(39, 'Nisi consequatur exercitationem inventore id recusandae dolorum dolor. Non recusandae pariatur sed quaerat aliquam id sequi in. At facere eveniet possimus harum. Deserunt doloribus qui aperiam at ullam non dicta quia.', NULL, 7, 23, 5, '2024-10-22 10:14:29', '2024-10-22 10:14:29'),
(40, 'Repellendus aperiam et rerum veritatis. Impedit assumenda blanditiis ut vel aut. Nostrum velit corporis alias quibusdam ad ea omnis dolor. Rerum dolore fuga iste nobis molestiae.', NULL, 3, 23, 2, '2024-10-22 10:14:29', '2024-10-22 10:14:29'),
(41, 'Voluptatibus occaecati consectetur et quis labore. Iste optio quo itaque sint laborum et. Error ipsa qui rerum voluptas et eius. Et molestias in enim cupiditate corrupti.', NULL, 5, 27, 8, '2024-10-22 10:17:19', '2024-10-22 10:17:19'),
(42, 'Dicta consequatur sit tempora placeat laboriosam et ullam. Ut dolores error enim quos velit iure. Autem occaecati eius et aut laudantium error.', NULL, 1, 21, 9, '2024-10-22 10:17:19', '2024-10-22 10:17:19'),
(43, 'Quia et veritatis corporis quae molestias reiciendis. Quis debitis quo pariatur qui ut molestiae. Earum qui autem incidunt eveniet id enim.', NULL, NULL, 27, 1, '2024-10-22 10:17:19', '2024-10-22 10:17:19'),
(44, 'Vel ut qui aut omnis delectus. Consectetur vero culpa culpa enim deserunt sed harum aut.', NULL, NULL, 27, 8, '2024-10-22 10:17:19', '2024-10-22 10:17:19'),
(45, 'Perferendis quia numquam blanditiis non explicabo fugit dolor. Beatae corrupti fuga explicabo. Repellat aut earum quo magni ipsam quis quas est. Qui amet voluptatem nisi minima voluptas officiis. Et et aliquam voluptatem accusamus.', NULL, 1, 26, 5, '2024-10-22 10:17:19', '2024-10-22 10:17:19'),
(46, 'Ratione dolorem tenetur repudiandae quam vero aperiam a. Dolor occaecati sit facere dolor minima. Blanditiis sunt ut iure pariatur.', NULL, 6, 22, 5, '2024-10-22 10:17:19', '2024-10-22 10:17:19'),
(47, 'Porro ut dignissimos est eum explicabo dolores ratione. Quisquam rerum expedita molestias doloremque. Velit ad autem et deserunt voluptatem enim autem. Est omnis unde eius.', NULL, NULL, 19, 4, '2024-10-22 10:17:20', '2024-10-22 10:17:20'),
(48, 'Suscipit aliquid omnis quibusdam repellat. Quia ullam eum non molestiae dignissimos dolor. Tempora voluptate ipsa dolorem id. Harum earum sunt possimus voluptatem rerum. Dignissimos doloribus minima excepturi ex eum.', NULL, 9, 24, 3, '2024-10-22 10:17:20', '2024-10-22 10:17:20'),
(49, 'Natus sunt culpa cum. Esse laudantium adipisci consequatur deleniti earum sit.', NULL, 1, 24, 10, '2024-10-22 10:17:20', '2024-10-22 10:17:20'),
(50, 'Quo praesentium quod sapiente molestias sed repellat consequatur excepturi. Incidunt ullam quod quia temporibus. Molestiae et libero minus ut provident ea.', NULL, NULL, 25, 2, '2024-10-22 10:17:20', '2024-10-22 10:17:20'),
(51, 'Aperiam ab modi magnam. Nemo quo laboriosam quasi quia impedit quod. Sint necessitatibus dolores neque quisquam. Voluptate iure aliquid optio quo eius est sit.', NULL, 6, 26, 1, '2024-10-22 10:18:54', '2024-10-22 10:18:54'),
(52, 'Qui qui dolor cumque voluptatem. Provident voluptate est odit minima sed ut. Fugit maxime consequatur et ullam. Aut beatae eligendi quia dolore ipsa ullam et.', NULL, 7, 24, 1, '2024-10-22 10:18:54', '2024-10-22 10:18:54'),
(53, 'Voluptatem non at rem itaque. Cupiditate ut iusto assumenda laborum odit voluptas. Fugiat necessitatibus id error repellat ipsam. Beatae sed architecto ullam labore laborum sequi.', NULL, NULL, 19, 4, '2024-10-22 10:18:54', '2024-10-22 10:18:54'),
(54, 'Eos cum qui amet est sunt sunt. Illo numquam consequatur eaque optio. Suscipit vel maxime quisquam. Molestiae dolorem quo vero eos rerum sed. Qui voluptates nihil quo enim odio. Vero iusto debitis nemo eveniet. Cum repudiandae sint repellat molestiae.', NULL, 6, 21, 6, '2024-10-22 10:18:54', '2024-10-22 10:18:54'),
(55, 'Voluptatem voluptatem id et ducimus. Iste ipsa mollitia dolorem omnis et. Suscipit harum repellendus voluptate quia sunt voluptatem maiores. Ex nobis molestias aut rerum rem ipsa.', NULL, 3, 22, 1, '2024-10-22 10:18:54', '2024-10-22 10:18:54'),
(56, 'Ab nemo perferendis ut sapiente. Nam molestiae expedita ullam porro. Aut distinctio sit natus pariatur praesentium. Ipsa iusto veniam nisi tempora. Sunt eos ratione non ut officia.', NULL, 10, 23, 6, '2024-10-22 10:18:54', '2024-10-22 10:18:54'),
(57, 'Similique voluptas rerum excepturi quod ipsam. Aliquid nostrum sit nihil libero ipsam voluptas omnis omnis.', NULL, NULL, 25, 8, '2024-10-22 10:18:54', '2024-10-22 10:18:54'),
(58, 'Repellat omnis minus assumenda minima in ut in. Aut sequi placeat tempore molestiae.', NULL, 1, 21, 2, '2024-10-22 10:18:54', '2024-10-22 10:18:54'),
(59, 'Deserunt non provident deleniti maiores illo. Sed beatae ex voluptatibus pariatur est unde dolore. Nemo maiores sit corrupti ut in. Voluptates laborum autem ullam natus.', NULL, NULL, 27, 2, '2024-10-22 10:18:54', '2024-10-22 10:18:54'),
(60, 'Ut magnam accusamus assumenda voluptas voluptatum omnis et. Voluptatem laborum numquam modi et. Velit ipsum laboriosam odit molestiae totam et. Sed suscipit quo nostrum in quo culpa distinctio.', NULL, 6, 23, 6, '2024-10-22 10:18:54', '2024-10-22 10:18:54'),
(61, 'Quas quia similique doloremque quia et reiciendis. Eos harum accusantium accusantium amet et quia. Voluptates nihil culpa accusamus ut. Et iure voluptas aut omnis.', NULL, NULL, 23, 2, '2024-10-22 10:21:02', '2024-10-22 10:21:02'),
(62, 'Sit sed voluptas nemo dignissimos in et voluptatem placeat. Dolor veritatis incidunt ratione nisi quia sit. Ducimus tenetur et possimus repellat. Laboriosam eaque laboriosam ut consequatur.', NULL, NULL, 24, 7, '2024-10-22 10:21:02', '2024-10-22 10:21:02'),
(63, 'Totam quasi fuga rem commodi repellendus. Ab quia accusamus dolor omnis molestiae natus. Inventore atque et aut eius omnis praesentium. Maiores tempore id eligendi qui minima ratione nisi.', NULL, 9, 26, 9, '2024-10-22 10:21:02', '2024-10-22 10:21:02'),
(64, 'Et perferendis debitis quis quia. Est magnam accusamus numquam eveniet. Ea quis est harum accusantium eos. Tempore voluptates facere quis autem et saepe quaerat. Ut alias in molestiae maxime deleniti. Voluptatem illum officia quas reiciendis.', NULL, 9, 27, 2, '2024-10-22 10:21:02', '2024-10-22 10:21:02'),
(65, 'Modi iure fugiat similique aliquam error non. Voluptatem consectetur eaque autem quo similique harum voluptas. Sed alias id rerum ipsum iste. Sint aut molestias quibusdam nostrum aut temporibus.', NULL, NULL, 20, 1, '2024-10-22 10:21:02', '2024-10-22 10:21:02'),
(66, 'Et enim recusandae aut voluptas dicta iusto itaque. Quasi omnis expedita provident beatae quibusdam ut magni. Ut maiores voluptatem excepturi molestiae harum praesentium optio.', NULL, NULL, 19, 2, '2024-10-22 10:21:02', '2024-10-22 10:21:02'),
(67, 'Ad corporis odio quaerat quia deserunt ut dolores et. Explicabo atque harum a est hic aut facere. Ducimus non quod qui facilis possimus veritatis. Dolor quo sit in et est laboriosam. Eaque consequuntur ea facere dignissimos.', NULL, 8, 27, 7, '2024-10-22 10:21:02', '2024-10-22 10:21:02'),
(68, 'Amet tempore nobis molestias quod velit iure. Corporis facere voluptate non occaecati doloremque. Laborum quia eum ut est a sed. Natus et aperiam cumque deserunt.', NULL, 3, 26, 9, '2024-10-22 10:21:02', '2024-10-22 10:21:02'),
(69, 'Optio repellat sunt ducimus voluptas amet. Quia molestiae maxime rem libero explicabo cumque. Tempora voluptatem quisquam dignissimos eligendi pariatur nesciunt enim. Nemo neque ad ad sapiente ut. Ipsum explicabo ad rerum perferendis itaque.', NULL, NULL, 25, 9, '2024-10-22 10:21:02', '2024-10-22 10:21:02'),
(70, 'Error quaerat atque ea molestiae sit. Earum et architecto ab repudiandae non. Odio quia voluptatem sequi voluptate et numquam et voluptas. Nulla incidunt ut doloremque odit. Hic in dolorem quidem consequatur placeat minus.', NULL, NULL, 23, 1, '2024-10-22 10:21:02', '2024-10-22 10:21:02'),
(71, 'Aspernatur illo inventore ut harum reiciendis. Porro est sunt sit rerum molestiae voluptatem temporibus. Qui libero laudantium omnis iste dolorem rerum dolorem. Dolorem nihil rerum autem.', NULL, 6, 19, 1, '2024-10-22 10:21:22', '2024-10-22 10:21:22'),
(72, 'Voluptas enim est quo quo sint repellat sunt. Molestiae quia hic asperiores beatae necessitatibus suscipit libero. Est qui aut voluptatem libero eum quod. Cupiditate illum magnam sit. Maiores molestiae consequatur ipsum officia.', NULL, NULL, 22, 6, '2024-10-22 10:21:22', '2024-10-22 10:21:22'),
(73, 'Dolorem sapiente eum magni ab. Quis neque eligendi at culpa sunt quos molestias est. Molestias distinctio quo sint rem. Ipsum animi enim voluptatem quo culpa id.', NULL, NULL, 19, 1, '2024-10-22 10:21:22', '2024-10-22 10:21:22'),
(74, 'Asperiores non dignissimos repudiandae. Rerum ad ex magni quas ea repellat aliquid. Possimus ipsam ab fugit.', NULL, NULL, 26, 2, '2024-10-22 10:21:22', '2024-10-22 10:21:22'),
(75, 'Doloribus porro suscipit quia consectetur. Sed est fuga natus hic asperiores maiores explicabo dicta. In odio error illum architecto accusamus provident rerum dolores.', NULL, NULL, 25, 1, '2024-10-22 10:21:22', '2024-10-22 10:21:22'),
(76, 'Autem aliquam dolorem sint facere provident. Blanditiis magnam laboriosam omnis aspernatur. Eos sunt rem fugit eius rerum qui.', NULL, 4, 18, 6, '2024-10-22 10:21:22', '2024-10-22 10:21:22'),
(77, 'Nam nesciunt ut voluptatibus esse sint et deserunt. Nostrum sunt dolorum hic est. Blanditiis aut exercitationem similique animi voluptate aspernatur in. Necessitatibus ad magni qui ut nihil atque.', NULL, NULL, 22, 5, '2024-10-22 10:21:22', '2024-10-22 10:21:22'),
(78, 'Totam ad amet omnis id blanditiis voluptatem similique. Neque voluptatum explicabo illo aliquam est pariatur. Autem aut adipisci sunt fugiat molestiae. Omnis dolor adipisci culpa molestias assumenda.', NULL, 7, 23, 5, '2024-10-22 10:21:22', '2024-10-22 10:21:22'),
(79, 'Eum molestiae consequatur eaque occaecati recusandae animi non. Voluptatum nesciunt sunt error est. Minima cupiditate asperiores est delectus voluptatem dolorem quasi. Et modi et tempore.', NULL, NULL, 25, 8, '2024-10-22 10:21:22', '2024-10-22 10:21:22'),
(80, 'Sit eum ipsam quisquam aut quia. Voluptatem et vel eum neque quis ad. Ipsam deleniti dolorem quas corporis molestias. Sed dolor nihil sit. Quae nemo quo corrupti quis. Eius impedit qui soluta. Facere temporibus nostrum ut quam quasi sunt.', NULL, NULL, 20, 9, '2024-10-22 10:21:22', '2024-10-22 10:21:22'),
(81, 'Totam omnis inventore vitae qui. Nam similique ullam omnis dolor. Omnis ea blanditiis quae minima. Officiis eius numquam magni quisquam.', NULL, NULL, 22, 4, '2024-10-22 10:21:39', '2024-10-22 10:21:39'),
(82, 'Ut sed libero ipsum dolorem esse explicabo debitis est. Numquam odit ipsam explicabo error nemo. Ut soluta harum et. Quisquam eveniet labore sit nobis. Magnam autem alias velit enim aut non rerum velit. Facilis recusandae quas ipsam odit qui ut sint.', NULL, 9, 24, 1, '2024-10-22 10:21:39', '2024-10-22 10:21:39'),
(83, 'Quia voluptatum voluptate occaecati cupiditate harum odit. Recusandae qui ea molestiae. Sed numquam vel quasi qui.', NULL, 1, 27, 4, '2024-10-22 10:21:39', '2024-10-22 10:21:39'),
(84, 'Maiores dolorum earum impedit occaecati omnis. Non temporibus vel repudiandae nam cumque. Reiciendis impedit minus animi sed tempore. Qui consectetur neque facilis praesentium et quo. Rerum fuga aperiam dolores quia sit blanditiis.', NULL, 8, 22, 5, '2024-10-22 10:21:39', '2024-10-22 10:21:39'),
(85, 'Saepe qui unde tenetur inventore. Tempore nulla nisi perspiciatis nesciunt error molestiae. Animi consectetur quia soluta rem eum.', NULL, NULL, 20, 7, '2024-10-22 10:21:39', '2024-10-22 10:21:39'),
(86, 'Consequatur ea explicabo et vel. Est aut est maiores eum voluptas omnis excepturi. Qui eius maiores nam labore dignissimos ipsam accusantium.', NULL, NULL, 19, 3, '2024-10-22 10:21:39', '2024-10-22 10:21:39'),
(87, 'Quo ab iusto architecto soluta quae est quisquam. Rerum dolorum earum illo non quas. Est autem illum corrupti dolores fugit. Quasi non eligendi harum voluptate doloribus id. Corrupti quis aperiam soluta optio totam.', NULL, NULL, 26, 6, '2024-10-22 10:21:39', '2024-10-22 10:21:39'),
(88, 'Ipsum tenetur ratione et ut quod. Occaecati reiciendis culpa aliquid quia. Soluta omnis doloremque reiciendis fuga et.', NULL, 10, 24, 2, '2024-10-22 10:21:39', '2024-10-22 10:21:39'),
(89, 'Nobis voluptates eligendi a asperiores. Quisquam quibusdam beatae quod alias. Molestiae quis culpa rerum. Deleniti quos nisi repellendus sunt enim.', NULL, 1, 23, 1, '2024-10-22 10:21:39', '2024-10-22 10:21:39'),
(90, 'Quod dolorem sapiente dolores assumenda quia laboriosam aut quis. Aut debitis sit qui est consequatur quaerat ad. Eos ut sed quia id ipsam aperiam eveniet minus.', NULL, 1, 22, 7, '2024-10-22 10:21:39', '2024-10-22 10:21:39'),
(91, 'Eligendi ut iste eaque consequatur fuga ea dolore officia. Inventore exercitationem quo aut sit illo praesentium. Dicta sapiente ex veniam.', NULL, 8, 19, 6, '2024-10-22 10:22:20', '2024-10-22 10:22:20'),
(92, 'Et aut velit aut sit repudiandae et minus. Reprehenderit ut autem pariatur molestiae cum quod. Ut omnis deserunt magnam sunt quia odio iusto. Itaque et dolores necessitatibus perspiciatis nulla rerum. Veniam eveniet quia quis alias aliquid.', NULL, 8, 26, 4, '2024-10-22 10:22:20', '2024-10-22 10:22:20'),
(93, 'Dolorem quas vitae sint sed et. Et et ut atque qui. Aut ut totam qui natus. Facilis nobis eaque corrupti ad nobis. Voluptate vero tempora autem dolorem totam.', NULL, NULL, 23, 9, '2024-10-22 10:22:20', '2024-10-22 10:22:20'),
(94, 'Dolores aliquam veritatis omnis ducimus. Laudantium perspiciatis ducimus quia vel. Qui facere vitae qui voluptates neque et molestias. Sunt similique quia error omnis repellendus.', NULL, NULL, 19, 5, '2024-10-22 10:22:20', '2024-10-22 10:22:20'),
(95, 'Sapiente neque cupiditate excepturi vero aspernatur rerum impedit enim. Ex dolorum temporibus dolores eos vel. Cupiditate quo deserunt aliquam laborum sunt. Eligendi qui porro vero et porro dolore numquam.', NULL, NULL, 24, 5, '2024-10-22 10:22:20', '2024-10-22 10:22:20'),
(96, 'Expedita deleniti amet minima voluptatem deserunt ut. Nulla veritatis deleniti non eaque amet. Quaerat sed qui iure earum quae delectus.', NULL, 8, 24, 8, '2024-10-22 10:22:20', '2024-10-22 10:22:20'),
(97, 'Voluptatem sed quo et nostrum fugiat debitis at. Dolor quas placeat repellendus aperiam ut qui. Soluta fugiat reiciendis suscipit quae aliquam.', NULL, 7, 19, 8, '2024-10-22 10:22:20', '2024-10-22 10:22:20'),
(98, 'Vel impedit corrupti iusto delectus error exercitationem aut facere. Eligendi repudiandae eius dolore quo veritatis eos. Quia cupiditate soluta nostrum accusantium repellat nihil. Et ex animi asperiores suscipit.', NULL, NULL, 19, 6, '2024-10-22 10:22:20', '2024-10-22 10:22:20'),
(99, 'Recusandae et autem fugit itaque rerum. Unde voluptas autem voluptas corporis eaque earum facilis. Voluptatibus ea sit earum quia adipisci. Autem quo amet culpa aut libero.', NULL, 8, 19, 3, '2024-10-22 10:22:20', '2024-10-22 10:22:20'),
(100, 'Aperiam placeat beatae dolore aut porro rerum vel. Perferendis autem dolor quia hic et blanditiis. Placeat sunt eveniet dolor veniam id ducimus odio. Distinctio optio et dolore dolores.', NULL, NULL, 22, 7, '2024-10-22 10:22:20', '2024-10-22 10:22:20'),
(101, 'Enim perspiciatis deleniti provident et qui ut. Sit minus ducimus veniam doloremque modi quo accusamus. Est commodi dignissimos et recusandae quisquam cumque. Cumque dicta reiciendis est voluptatem magni qui.', NULL, 10, 20, 9, '2024-10-22 10:22:28', '2024-10-22 10:22:28'),
(102, 'Voluptatibus molestias eveniet ullam tempore quis voluptatibus. Adipisci error voluptatem non nihil iure natus sit. Necessitatibus aliquid et voluptas vitae sit consequatur. Omnis ipsa animi esse sapiente non.', NULL, 8, 21, 2, '2024-10-22 10:22:28', '2024-10-22 10:22:28'),
(103, 'Itaque iure excepturi ipsum culpa sed et. Ea animi aut praesentium earum laborum. Est placeat hic qui aut blanditiis pariatur quam.', NULL, 6, 22, 9, '2024-10-22 10:22:28', '2024-10-22 10:22:28'),
(104, 'Quia eos quo quia sint quos recusandae sunt eaque. Aperiam veniam nesciunt hic quos. Veniam expedita non et beatae. Dolorem tempore et minus eaque.', NULL, NULL, 18, 7, '2024-10-22 10:22:28', '2024-10-22 10:22:28'),
(105, 'Ea voluptatibus rerum officiis nisi ducimus delectus. Architecto et ut consequuntur sit ea. Asperiores ut reiciendis placeat quae esse corporis nemo. Quia sed odio nihil pariatur ut. Officiis aliquam ut perferendis eius perferendis omnis fugiat.', NULL, NULL, 20, 3, '2024-10-22 10:22:28', '2024-10-22 10:22:28'),
(106, 'Non voluptatem quis nesciunt consequatur sed repellendus perferendis. Aspernatur quidem sint earum voluptates commodi. Eum sapiente voluptas in nam consequatur.', NULL, NULL, 26, 7, '2024-10-22 10:22:28', '2024-10-22 10:22:28'),
(107, 'Ea repudiandae qui recusandae veniam dolorum explicabo incidunt. Dolor modi porro provident blanditiis quas aut id. Voluptate quasi magni aut id ratione eligendi rerum.', NULL, NULL, 27, 4, '2024-10-22 10:22:28', '2024-10-22 10:22:28'),
(108, 'Adipisci qui ut et quam omnis aut. Minima quaerat fugit aut vero. Nemo quia ut at. Dolorem sapiente et laudantium ipsa soluta cum officia. Sit ut cum et sunt id. Nemo sequi ipsam non et laborum aut quo.', NULL, 8, 20, 3, '2024-10-22 10:22:28', '2024-10-22 10:22:28'),
(109, 'Aspernatur modi incidunt harum nemo doloremque alias omnis. Enim neque odit laborum quia ducimus. Repellendus totam sunt magnam sit autem. Debitis accusamus eum et ad.', NULL, 2, 21, 5, '2024-10-22 10:22:28', '2024-10-22 10:22:28'),
(110, 'Inventore qui eligendi tempora ex. Consectetur amet quia quae reiciendis. Doloribus est omnis iusto qui quod fugit assumenda. Fugiat est nobis cupiditate aliquid aut. Et eum dolorum aliquam rerum voluptatem eos voluptate.', NULL, NULL, 22, 3, '2024-10-22 10:22:28', '2024-10-22 10:22:28'),
(111, 'Aut et odio tempore enim et quod dolorem. Blanditiis molestias voluptate voluptatibus magni quidem atque eius. Aut cupiditate id ab nihil. Ratione est cumque doloribus.', NULL, 8, 22, 2, '2024-10-22 10:23:28', '2024-10-22 10:23:28'),
(112, 'Et labore voluptas aut consequatur molestias quisquam. Consequatur maxime adipisci fugit rerum dolores consequatur.', NULL, 4, 24, 10, '2024-10-22 10:23:28', '2024-10-22 10:23:28'),
(113, 'Cumque non et reprehenderit. Quia ducimus sed quasi voluptatem consectetur dolorem non vel. Voluptatem velit ab excepturi velit qui voluptatum voluptatem.', NULL, NULL, 23, 3, '2024-10-22 10:23:28', '2024-10-22 10:23:28'),
(114, 'Voluptatum magnam sequi debitis maiores qui dolor voluptatem. Hic architecto corporis ut quia. Voluptatibus cumque et eos non delectus. Odit modi omnis natus sapiente repellendus explicabo possimus.', NULL, NULL, 18, 10, '2024-10-22 10:23:28', '2024-10-22 10:23:28'),
(115, 'Quod non debitis quo illo qui ut. Numquam nobis consequatur ut est. Odit quo aut sit et. Illo libero natus illo accusamus dolores doloribus. Mollitia vel voluptas dolor et similique quas placeat. Voluptatem quis esse veritatis cum. Et hic esse nihil.', NULL, 5, 22, 4, '2024-10-22 10:23:28', '2024-10-22 10:23:28'),
(116, 'Est eaque magni labore quo sunt. Quis dolorem autem quam ullam. Illum et voluptas in est maiores in. Distinctio distinctio ex totam et non sunt vel.', NULL, 3, 27, 1, '2024-10-22 10:23:28', '2024-10-22 10:23:28'),
(117, 'Nostrum molestiae accusamus fugiat consequuntur. Aliquam explicabo et delectus quis qui. Voluptatem doloremque est est debitis.', NULL, NULL, 26, 5, '2024-10-22 10:23:28', '2024-10-22 10:23:28'),
(118, 'Et quis enim eum corrupti optio illum voluptas. Dolor distinctio iste consequatur quam laudantium dolore. Quasi id vitae autem harum earum architecto veniam.', NULL, NULL, 18, 10, '2024-10-22 10:23:28', '2024-10-22 10:23:28'),
(119, 'Dignissimos aperiam qui qui. Blanditiis maiores voluptatem voluptatem recusandae in tempora. Odio incidunt ratione omnis voluptatum blanditiis inventore.', NULL, 7, 21, 9, '2024-10-22 10:23:28', '2024-10-22 10:23:28'),
(120, 'Debitis magni earum deserunt dolores odio sunt. Voluptas ut quibusdam culpa. Voluptatem est natus architecto atque doloremque quis. Deserunt commodi eos voluptatem nemo quo.', NULL, 6, 22, 10, '2024-10-22 10:23:28', '2024-10-22 10:23:28'),
(121, 'At tempora eum a ut aperiam magni ipsa. Saepe et cupiditate consequatur temporibus aut veritatis. Quia suscipit quo explicabo commodi rerum sapiente veniam ducimus. Aperiam et aut voluptatem modi ex.', NULL, 10, 26, 2, '2024-10-22 10:30:03', '2024-10-22 10:30:03'),
(122, 'Quis dolor quia libero quia et assumenda officia rerum. Eligendi quo rerum sunt et ea doloribus. Saepe ex ea dicta consectetur inventore voluptatem.', NULL, 1, 22, 6, '2024-10-22 10:30:03', '2024-10-22 10:30:03'),
(123, 'Totam harum dolore atque odit libero consequatur. Et et quia sapiente rerum natus id eum. Necessitatibus fugit natus a veritatis magnam. Voluptatem ullam labore adipisci itaque. Natus consequatur provident maxime doloribus et aut.', NULL, NULL, 25, 9, '2024-10-22 10:30:03', '2024-10-22 10:30:03'),
(124, 'Fugit harum qui tempora pariatur labore. Qui reprehenderit non ullam saepe repudiandae magni libero aliquam. Sequi ipsam ratione corporis mollitia voluptas id sit omnis. Ducimus hic pariatur magni.', NULL, 9, 20, 6, '2024-10-22 10:30:03', '2024-10-22 10:30:03'),
(125, 'Exercitationem est consequatur itaque nihil. Ducimus quidem fugit iste et reprehenderit quos sequi ut. Voluptates doloremque recusandae quisquam vel quia aut.', NULL, NULL, 19, 5, '2024-10-22 10:30:03', '2024-10-22 10:30:03'),
(126, 'Voluptas voluptas consectetur totam nostrum ex ducimus sed. Quidem et rem voluptatem aut. Commodi quibusdam esse maxime molestiae.', NULL, 9, 19, 3, '2024-10-22 10:30:03', '2024-10-22 10:30:03'),
(127, 'Possimus aliquid a dolores quis. Explicabo sit distinctio ut aperiam qui esse magnam recusandae. Doloribus qui sed nobis dolores et delectus nulla.', NULL, 9, 26, 2, '2024-10-22 10:30:03', '2024-10-22 10:30:03'),
(128, 'Suscipit magnam esse ut dolorum. Et dolorem ut sunt porro itaque doloremque qui. Odio provident praesentium non voluptatem molestias voluptas delectus at. Veritatis officiis eaque nostrum molestias molestias ut qui.', NULL, 9, 23, 8, '2024-10-22 10:30:03', '2024-10-22 10:30:03'),
(129, 'Quam nihil est porro nobis nemo voluptatem sed sed. Et consequatur qui aut voluptas reiciendis. Reprehenderit rem sit nulla nemo quia ducimus. Eos quis quia incidunt aliquam repudiandae voluptas.', NULL, 10, 18, 3, '2024-10-22 10:30:03', '2024-10-22 10:30:03'),
(130, 'Alias reiciendis assumenda provident repellat. Ex illum quos et cumque. Mollitia molestias ipsum saepe sit reprehenderit ducimus nisi a. Nemo est ut et aliquid et consequatur.', NULL, 6, 20, 1, '2024-10-22 10:30:03', '2024-10-22 10:30:03'),
(131, 'Molestias minima omnis corporis dolor excepturi. Atque excepturi sunt praesentium. Dolores et nam beatae assumenda sit recusandae eligendi. Illo animi ex dignissimos qui nihil aut aut.', NULL, NULL, 27, 6, '2024-10-22 10:31:35', '2024-10-22 10:31:35'),
(132, 'Ducimus quidem architecto dicta ut omnis voluptatem temporibus. Hic illo saepe ducimus aut. Quibusdam nam iusto qui animi laboriosam numquam vero. Ut quos molestiae id illo impedit. Eligendi vel quia quos nemo.', NULL, 1, 20, 6, '2024-10-22 10:31:35', '2024-10-22 10:31:35'),
(133, 'Et consequatur exercitationem deserunt. Eius quidem eos et sint voluptates sunt quos. Quo necessitatibus porro aspernatur.', NULL, 5, 18, 3, '2024-10-22 10:31:35', '2024-10-22 10:31:35'),
(134, 'Consequuntur quam voluptatem sint maiores et. Alias in et et et libero. Officiis consectetur amet provident saepe amet architecto.', NULL, NULL, 27, 6, '2024-10-22 10:31:35', '2024-10-22 10:31:35'),
(135, 'Fugiat sed quod tempora tempore qui praesentium quidem. Et ipsam officiis repudiandae sint. Inventore nulla voluptate ut neque dolor sit. Recusandae velit ullam architecto officiis consequatur nesciunt repudiandae.', NULL, 8, 22, 3, '2024-10-22 10:31:35', '2024-10-22 10:31:35'),
(136, 'Pariatur laboriosam sint deleniti sit magni quas. Unde dolorem voluptatem aut quo. Nihil officia dolores consequatur vero repudiandae. Iste dolorem expedita qui aperiam.', NULL, NULL, 21, 7, '2024-10-22 10:31:35', '2024-10-22 10:31:35'),
(137, 'Repellendus ab odit ut eveniet culpa. Nihil rerum pariatur soluta eaque ut et. A et deleniti ratione sunt. Labore officiis maiores qui inventore exercitationem repellendus.', NULL, 8, 22, 7, '2024-10-22 10:31:35', '2024-10-22 10:31:35'),
(138, 'Quae quasi qui in nemo provident. Sit temporibus sint voluptatibus qui quas laboriosam. Quod cupiditate tempore occaecati occaecati quisquam et. At incidunt dolor dolor illum. Omnis praesentium in magnam.', NULL, 6, 19, 9, '2024-10-22 10:31:35', '2024-10-22 10:31:35'),
(139, 'Eaque atque ut dolores rerum sint. Quis at aut veritatis quos asperiores omnis. Mollitia facilis quos nesciunt quo numquam sed ut. Quia sit totam ratione blanditiis quisquam voluptas ut.', NULL, NULL, 24, 6, '2024-10-22 10:31:35', '2024-10-22 10:31:35'),
(140, 'Fugit ea similique enim dolorum exercitationem. Porro dolor assumenda quidem. Possimus voluptatibus nihil eligendi adipisci eligendi.', NULL, 1, 27, 6, '2024-10-22 10:31:35', '2024-10-22 10:31:35'),
(141, 'Voluptas nostrum quos a similique consectetur. Fugit voluptates autem adipisci eligendi facere rerum ab. Molestiae et earum saepe nulla.', NULL, NULL, 22, 1, '2024-10-22 10:32:42', '2024-10-22 10:32:42'),
(142, 'Iusto dolorem quis sint nemo sapiente. Deleniti libero voluptatem et nobis est ipsam corporis. Sint voluptas non eveniet voluptatum inventore culpa.', NULL, 10, 25, 1, '2024-10-22 10:32:42', '2024-10-22 10:32:42'),
(143, 'Facere eum quaerat rerum et eum magnam consequatur. Veniam facere nulla qui. Qui aut adipisci culpa iusto repellendus voluptatibus maiores voluptates. Molestias repudiandae corrupti similique nemo reprehenderit.', NULL, 3, 27, 8, '2024-10-22 10:32:42', '2024-10-22 10:32:42'),
(144, 'Delectus qui neque id dolorem voluptatem incidunt. Fuga sunt ut deserunt numquam deserunt ratione. Fugit soluta ut aut.', NULL, NULL, 18, 1, '2024-10-22 10:32:42', '2024-10-22 10:32:42'),
(145, 'Necessitatibus soluta qui quae a dolorem perspiciatis illum est. Amet ut culpa ut fuga magni. Dolores illo veniam voluptas eum vero tempore. Fugiat eaque reprehenderit atque totam et.', NULL, 3, 18, 9, '2024-10-22 10:32:42', '2024-10-22 10:32:42'),
(146, 'Quisquam possimus debitis enim voluptas nemo similique quae. Consectetur doloremque nemo amet aut non. Maxime quia beatae quia atque et officia.', NULL, 4, 25, 5, '2024-10-22 10:32:42', '2024-10-22 10:32:42'),
(147, 'Blanditiis omnis neque qui rerum qui non. Non suscipit nobis aut facere vero. Quisquam ut beatae numquam ut nostrum. Id repellendus labore aut.', NULL, NULL, 22, 8, '2024-10-22 10:32:42', '2024-10-22 10:32:42'),
(148, 'Totam qui veniam laborum soluta similique culpa laborum laudantium. Nulla aut dolorem eum eligendi. Occaecati tempora modi repellendus doloribus.', NULL, 7, 22, 10, '2024-10-22 10:32:42', '2024-10-22 10:32:42'),
(149, 'Quia natus occaecati pariatur odit harum. Voluptate est sapiente optio enim quo at. Doloremque distinctio consequatur aut asperiores quibusdam placeat illo. Nihil voluptatem quia laudantium nesciunt optio dignissimos eligendi.', NULL, NULL, 21, 9, '2024-10-22 10:32:42', '2024-10-22 10:32:42'),
(150, 'Deserunt reprehenderit et asperiores laborum veritatis autem. Qui ut autem in ipsa quasi tempora. Non laborum suscipit voluptatem consequatur consequatur autem.', NULL, 3, 19, 1, '2024-10-22 10:32:42', '2024-10-22 10:32:42'),
(151, 'Exercitationem voluptatem inventore nobis. Voluptatum velit nihil illum. Nobis quia omnis architecto adipisci et. Porro ut magnam porro id culpa ut.', NULL, NULL, 25, 7, '2024-10-22 10:34:29', '2024-10-22 10:34:29'),
(152, 'Qui maiores laboriosam omnis. Odio perspiciatis facilis et minima incidunt excepturi voluptas. Soluta repellat distinctio aut eum dolorem aut. Beatae sapiente velit cumque commodi.', NULL, NULL, 24, 7, '2024-10-22 10:34:29', '2024-10-22 10:34:29'),
(153, 'Quia id occaecati rem mollitia doloremque. A minima voluptatem rerum nesciunt aut amet vitae. Quod est quasi quas consequuntur nobis magni. Eum dicta excepturi eligendi ullam.', NULL, 9, 22, 8, '2024-10-22 10:34:29', '2024-10-22 10:34:29'),
(154, 'In hic autem dolore possimus sunt incidunt aut dolore. Ea vitae eum autem. Et maiores ullam quia laboriosam ipsa sed ut.', NULL, NULL, 24, 2, '2024-10-22 10:34:29', '2024-10-22 10:34:29'),
(155, 'Molestias at quo voluptas qui nam. Voluptatibus odio temporibus dolores quis reiciendis. Voluptatem non blanditiis dolor eius error ad et.', NULL, NULL, 27, 5, '2024-10-22 10:34:29', '2024-10-22 10:34:29'),
(156, 'Sit aperiam quibusdam rerum id quia nobis. Non molestias voluptatum qui id. Earum amet fuga quam asperiores quibusdam sit sint.', NULL, 1, 24, 5, '2024-10-22 10:34:29', '2024-10-22 10:34:29'),
(157, 'Ab cumque nesciunt aperiam libero repellat rerum dolores. Aut at possimus ut sint at laboriosam in.', NULL, 5, 26, 9, '2024-10-22 10:34:29', '2024-10-22 10:34:29'),
(158, 'Voluptatibus id id minus laudantium quo ipsam ad quod. Modi ut dolor id dolorum sapiente odit. Laudantium quia recusandae blanditiis.', NULL, NULL, 22, 2, '2024-10-22 10:34:29', '2024-10-22 10:34:29'),
(159, 'Molestiae quae iure quia fugit. Perspiciatis vero voluptatibus in mollitia. Et voluptates sit et nulla. Corrupti dolorem fuga necessitatibus cupiditate quas cupiditate quis. Quidem dolorem autem qui error earum.', NULL, 2, 20, 10, '2024-10-22 10:34:29', '2024-10-22 10:34:29'),
(160, 'Aut quod perferendis eos quas iure aut. Consequatur modi quia labore. Qui beatae sed recusandae consequatur occaecati provident eveniet omnis. Aliquam necessitatibus necessitatibus sequi architecto qui.', NULL, NULL, 24, 7, '2024-10-22 10:34:29', '2024-10-22 10:34:29'),
(161, 'Et soluta recusandae porro aut ad. Eum culpa temporibus ut harum consectetur. Iusto quos nihil porro qui repudiandae.', NULL, 8, 24, 9, '2024-10-22 10:36:28', '2024-10-22 10:36:28'),
(162, 'Quia voluptatem culpa et eos quidem itaque accusantium. Voluptatem voluptatem non ut sint sint iure et. Fugit omnis animi nulla possimus animi tenetur dolore est. Ratione adipisci incidunt est reiciendis excepturi assumenda.', NULL, 3, 23, 1, '2024-10-22 10:36:28', '2024-10-22 10:36:28'),
(163, 'Enim doloremque cumque consequatur veritatis consequatur ex fugit et. Id unde veritatis quis voluptate debitis suscipit tempore. Nesciunt et voluptas ex id consequatur. Quod beatae aperiam sed culpa unde. Commodi unde dolorem omnis mollitia.', NULL, NULL, 24, 10, '2024-10-22 10:36:28', '2024-10-22 10:36:28'),
(164, 'Nostrum omnis velit dolor et aliquam quo. Corrupti totam corrupti quod rerum qui accusantium. Deleniti molestiae voluptatem cumque architecto voluptates.', NULL, 2, 25, 3, '2024-10-22 10:36:28', '2024-10-22 10:36:28'),
(165, 'Natus hic amet enim et. Culpa veniam vitae esse adipisci. Provident distinctio cupiditate voluptas error ut. Nesciunt accusantium esse dolor hic. Rerum id quam velit delectus dolor. Laboriosam ducimus consequatur ut consequatur delectus iure.', NULL, 9, 18, 6, '2024-10-22 10:36:28', '2024-10-22 10:36:28'),
(166, 'Est corporis tenetur suscipit neque voluptatem quod. Eaque facere consequuntur omnis dignissimos facilis tempore. Illo quia sit doloremque porro voluptas. Modi vel fuga voluptas cum ratione sit. Velit autem ut et et quas itaque dolore cupiditate.', NULL, NULL, 20, 6, '2024-10-22 10:36:28', '2024-10-22 10:36:28'),
(167, 'Iste omnis non et in at aliquid qui. Vel temporibus nobis sunt rerum ut quia. Repudiandae possimus quo eum porro et. Alias fugiat occaecati voluptatem sunt.', NULL, NULL, 19, 4, '2024-10-22 10:36:28', '2024-10-22 10:36:28'),
(168, 'Laboriosam laboriosam officiis accusantium libero est est est. Aut dolore qui eius error non et. Ipsam quaerat pariatur in.', NULL, NULL, 18, 1, '2024-10-22 10:36:28', '2024-10-22 10:36:28'),
(169, 'Non mollitia maxime explicabo ipsum accusamus laboriosam illo nesciunt. Ipsa iusto omnis nam est. Itaque consequuntur aperiam labore nam. Eligendi voluptas maiores nostrum iure asperiores.', NULL, NULL, 18, 5, '2024-10-22 10:36:28', '2024-10-22 10:36:28'),
(170, 'Quos hic consequatur dolorem sed aliquam veniam at. Asperiores nihil ea dolor nobis aut qui ipsa illum. Dolorem est voluptatibus eius voluptatem quidem. Et et soluta necessitatibus omnis pariatur et occaecati.', NULL, NULL, 27, 7, '2024-10-22 10:36:28', '2024-10-22 10:36:28'),
(171, 'Sint rem temporibus blanditiis quia. Laboriosam nobis aut voluptatem magni. In occaecati doloribus dolorem assumenda numquam accusamus. Necessitatibus repellendus sint tempora ab labore vero.', NULL, 10, 21, 2, '2024-10-22 10:37:31', '2024-10-22 10:37:31'),
(172, 'Quo adipisci molestiae earum nisi. Et voluptatum ea aperiam non. Maiores officia labore perspiciatis accusamus perferendis nihil iusto.', NULL, 9, 18, 8, '2024-10-22 10:37:31', '2024-10-22 10:37:31'),
(173, 'Unde perspiciatis in temporibus dolorem quisquam impedit. Tempora praesentium nihil soluta sapiente. Aliquam officia exercitationem corrupti. Impedit necessitatibus facilis et a ea porro ab.', NULL, 1, 18, 1, '2024-10-22 10:37:31', '2024-10-22 10:37:31'),
(174, 'Aliquam et vel velit ut vel. Placeat minima nostrum soluta dicta aut officia distinctio. Molestias placeat a quaerat architecto. Veritatis temporibus numquam qui adipisci. Quas at voluptates ut consequatur quidem et. Et incidunt ea a optio.', NULL, 1, 26, 5, '2024-10-22 10:37:31', '2024-10-22 10:37:31'),
(175, 'Quis debitis quis error est. Dolores ipsa error et pariatur voluptas fuga eaque. Nam tempora amet quis eaque itaque dolorem recusandae.', NULL, 8, 20, 3, '2024-10-22 10:37:31', '2024-10-22 10:37:31'),
(176, 'Pariatur doloribus ut animi reprehenderit iusto eligendi. Et aperiam ea voluptatum corrupti ipsa voluptate nesciunt. Iusto illo reiciendis delectus ad consequatur.', NULL, 5, 22, 1, '2024-10-22 10:37:31', '2024-10-22 10:37:31'),
(177, 'Fugit rerum et deleniti et ab. Totam molestias sit iste aspernatur. Dicta numquam et quam officia. Fugiat eligendi aperiam unde vitae odio et saepe. Ut delectus non ratione quia qui adipisci aperiam. In minima non saepe voluptatem eos pariatur.', NULL, 7, 26, 10, '2024-10-22 10:37:31', '2024-10-22 10:37:31'),
(178, 'Reprehenderit numquam sequi error sed. Adipisci molestiae delectus voluptate odit et non vel. Occaecati in voluptatem nihil rerum esse voluptas.', NULL, 3, 18, 3, '2024-10-22 10:37:31', '2024-10-22 10:37:31'),
(179, 'Nemo et magnam ut veritatis rem quibusdam aut. Ab qui aut praesentium aspernatur repudiandae aliquid eos. Quas atque sunt non nesciunt adipisci officiis.', NULL, 8, 25, 3, '2024-10-22 10:37:31', '2024-10-22 10:37:31'),
(180, 'Voluptatum omnis nobis nulla est. Corporis nesciunt deserunt debitis amet accusantium excepturi amet. Quisquam id fuga voluptas. Omnis doloribus velit velit aut itaque quo.', NULL, 8, 19, 6, '2024-10-22 10:37:31', '2024-10-22 10:37:31'),
(181, 'Deserunt illo reprehenderit id. Odit consequatur ratione fugit necessitatibus praesentium. Ad aut enim quae saepe et vel qui.', NULL, 7, 24, 2, '2024-10-22 10:38:47', '2024-10-22 10:38:47'),
(182, 'Ipsa et ipsa accusamus qui enim consequuntur ea. Tenetur quidem beatae iure dignissimos doloribus ducimus eum. Omnis nobis error ad atque quasi et eaque. Aut voluptas porro non enim. Ullam consequatur temporibus sunt nam. Non officia est recusandae.', NULL, 2, 26, 3, '2024-10-22 10:38:47', '2024-10-22 10:38:47'),
(183, 'Reiciendis sequi repellat natus et voluptatem. Odit et dolorum non temporibus. Delectus officia quod non.', NULL, 6, 20, 7, '2024-10-22 10:38:47', '2024-10-22 10:38:47'),
(184, 'Dignissimos ea consequatur perspiciatis et et odit nobis ut. Placeat non natus aliquam. Vitae eius voluptatem maxime asperiores corporis et laudantium. Qui fugit dolores molestiae et perspiciatis eos sint.', NULL, 1, 27, 1, '2024-10-22 10:38:47', '2024-10-22 10:38:47'),
(185, 'Reprehenderit ut deleniti laudantium sint consequatur. Aut quisquam magnam velit eaque. Rerum ipsam sit recusandae rerum iusto eos rerum. Assumenda aut aut optio corrupti delectus dolores fugit possimus.', NULL, 1, 26, 1, '2024-10-22 10:38:47', '2024-10-22 10:38:47'),
(186, 'Voluptatum impedit aperiam a. Vel facilis placeat rerum cum qui. Et voluptas dignissimos non in harum consequatur. Cupiditate consequatur assumenda aspernatur cumque quis quia. Quis sed explicabo hic consequatur ut. Ad quas et soluta non.', NULL, 10, 27, 5, '2024-10-22 10:38:47', '2024-10-22 10:38:47'),
(187, 'Odit non aut aut molestias. Cupiditate excepturi rerum impedit officiis quia. Et error et ipsa ab. Necessitatibus et atque necessitatibus et autem quisquam veniam. Dolore enim qui et earum ut cum ullam. Nesciunt occaecati dolor nesciunt.', NULL, 6, 22, 1, '2024-10-22 10:38:47', '2024-10-22 10:38:47'),
(188, 'Sit ex dolore et repellat ducimus. Magni et perspiciatis illo. Et omnis voluptatum atque assumenda. Dolor nesciunt suscipit illo dolor ipsam eum. Velit ea id aliquam consequatur et dolores aut. Nesciunt debitis distinctio praesentium est.', NULL, 8, 22, 1, '2024-10-22 10:38:47', '2024-10-22 10:38:47'),
(189, 'Voluptas soluta odio tempore aut voluptatum. Provident reprehenderit quos perspiciatis suscipit.', NULL, 59, 26, 6, '2024-10-22 10:38:47', '2024-10-22 10:38:47'),
(190, 'Et aut velit et et aliquid est omnis. Accusantium aspernatur commodi accusantium esse minus saepe.', NULL, 10, 20, 2, '2024-10-22 10:38:47', '2024-10-22 10:38:47'),
(191, 'Ad nemo blanditiis ut ea. Laborum labore labore dolore tempora ipsam. Praesentium qui error modi cupiditate temporibus voluptatem animi. Earum aut magni esse et quia accusamus quae. Vitae pariatur eum ut a nihil aut.', NULL, 5, 22, 7, '2024-10-22 10:39:25', '2024-10-22 10:39:25'),
(192, 'Dolorem reiciendis excepturi temporibus hic sit maxime eaque. Explicabo doloribus voluptas totam exercitationem repellat occaecati quos. Cumque dolorem veritatis in cum.', NULL, 8, 18, 5, '2024-10-22 10:39:25', '2024-10-22 10:39:25'),
(193, 'Voluptates ducimus tempore fugiat aspernatur. Aliquam et facere explicabo et aut suscipit molestiae. Autem dolor voluptates assumenda exercitationem. Officia id labore in aut.', NULL, 1, 26, 4, '2024-10-22 10:39:25', '2024-10-22 10:39:25'),
(194, 'Voluptatem ipsam tempore sed doloremque eius dolorum. Cumque veritatis nam aut beatae quod provident. Molestiae quidem numquam dolore cupiditate nihil.', NULL, 62, 24, 2, '2024-10-22 10:39:25', '2024-10-22 10:39:25'),
(195, 'Natus ex inventore reiciendis porro beatae totam. Ea eos quidem fugiat magni. In aliquam earum nisi sed.', NULL, 62, 23, 6, '2024-10-22 10:39:25', '2024-10-22 10:39:25'),
(196, 'Magni illo est qui voluptatem autem. Et quis qui quibusdam ab placeat consequatur itaque. Porro tempore et nostrum occaecati. Magni et maiores exercitationem optio ut soluta quo.', NULL, 59, 24, 10, '2024-10-22 10:39:25', '2024-10-22 10:39:25'),
(197, 'Repellat dolore consequatur suscipit corrupti. Voluptatem consequatur asperiores eius adipisci. Et corporis inventore culpa minus repellendus quaerat velit id. Necessitatibus et quaerat corporis nostrum quam modi tenetur.', NULL, 66, 20, 5, '2024-10-22 10:39:25', '2024-10-22 10:39:25'),
(198, 'Aut esse velit atque et dolor. Nostrum laboriosam esse architecto est doloribus minus quis.', NULL, 62, 21, 6, '2024-10-22 10:39:25', '2024-10-22 10:39:25'),
(199, 'Cumque id rerum maxime aut laboriosam et officiis. Ipsa quia voluptatem asperiores iure vel commodi culpa. Recusandae quo quae reiciendis nisi et et velit.', NULL, 10, 27, 4, '2024-10-22 10:39:25', '2024-10-22 10:39:25'),
(200, 'Repellendus et est modi. Qui aut vitae libero distinctio autem molestiae. Quam impedit officia magni fugiat animi et at. Non vel et similique voluptas autem dignissimos sunt.', NULL, 1, 27, 8, '2024-10-22 10:39:25', '2024-10-22 10:39:25');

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
(10, 'ABC00WH', 'dh', 'cod', 'Bradford Kulas', 'garland.hegmann@tromp.net', '1-458-915-2188', '14033 Hertha Mountain Suite 895\nWest Emilio, VA 99794-6280', NULL, 4, '2024-10-22 10:17:20', '2024-10-22 10:17:20'),
(11, 'ABC19HH', 'cxn', 'online', 'Dakota Champlin', 'tristian80@lehner.com', '(678) 658-8693', '63116 Ibrahim Isle Suite 248\nNitzscheberg, TX 82425-9398', 4, 1, '2024-10-22 10:17:20', '2024-10-22 10:17:20'),
(12, 'ABC74VV', 'cxn', 'online', 'Dewitt Koelpin', 'blick.vickie@prohaska.com', '+1-973-802-7001', '8697 Mueller Cape\nFarrellchester, NJ 96315-1801', 4, NULL, '2024-10-22 10:17:20', '2024-10-22 10:17:20'),
(13, 'ABC43HU', 'dh', 'cod', 'Lisa Kunde', 'erick42@collins.org', '(854) 983-0242', '69320 Lavina Prairie\nReichelshire, CO 84235', NULL, NULL, '2024-10-22 10:17:20', '2024-10-22 10:17:20'),
(14, 'ABC22GH', 'ghtc', 'cod', 'Dr. Matteo Stracke PhD', 'dexter01@larkin.com', '+1-907-697-7426', '6970 Ramona Meadows\nSouth Myra, WV 55634-2424', NULL, 4, '2024-10-22 10:17:20', '2024-10-22 10:17:20'),
(15, 'ABC56NC', 'clh', 'online', 'Dr. Victor Greenholt', 'shields.jessica@gmail.com', '(971) 661-0322', '377 Kirstin Walk\nWest Ignatiusstad, WY 55588', NULL, 3, '2024-10-22 10:18:54', '2024-10-22 10:18:54'),
(16, 'ABC74LD', 'dh', 'online', 'Prof. Eino Yost DVM', 'qmarks@yahoo.com', '828.466.2854', '28976 Breana Ranch\nNew Litzy, NV 78684', NULL, NULL, '2024-10-22 10:18:54', '2024-10-22 10:18:54'),
(17, 'ABC27DB', 'dgh', 'online', 'Shawna Fisher', 'webster61@hotmail.com', '+1-580-716-5100', '535 Noelia Stravenue\nCristborough, NM 57891', NULL, 5, '2024-10-22 10:18:54', '2024-10-22 10:18:54'),
(18, 'ABC21VF', 'dh', 'online', 'Pietro Hickle', 'mraz.brady@yahoo.com', '410-202-0267', '131 Alayna Pines Suite 946\nLake Devon, PA 97212', 1, NULL, '2024-10-22 10:18:54', '2024-10-22 10:18:54'),
(19, 'ABC55QQ', 'cxn', 'online', 'Jaunita Parisian DDS', 'fay.davis@lemke.com', '425.948.6214', '891 Roberts Centers\nJacobiville, KS 77372', NULL, NULL, '2024-10-22 10:18:54', '2024-10-22 10:18:54'),
(20, 'ABC48EI', 'dgh', 'online', 'Isidro O\'Reilly', 'violette.goyette@damore.com', '681.818.4686', '2855 Sawayn Shores\nColefurt, WV 45670-8646', 2, 3, '2024-10-22 10:21:02', '2024-10-22 10:21:02'),
(21, 'ABC76SR', 'dgh', 'online', 'Madisyn Haag', 'abe.gerhold@yahoo.com', '+1.872.982.6297', '695 Moore Courts\nLucyville, UT 10743-3665', NULL, 4, '2024-10-22 10:21:02', '2024-10-22 10:21:02'),
(22, 'ABC47SV', 'clh', 'online', 'Prof. Neal Stark', 'esther87@gmail.com', '(520) 822-0613', '88018 Nayeli Key\nRicebury, LA 58920', NULL, 5, '2024-10-22 10:21:02', '2024-10-22 10:21:02'),
(23, 'ABC25II', 'dh', 'online', 'Flo Goodwin', 'bernita14@daniel.biz', '815-905-4045', '650 Bradly Trafficway\nLake Samir, DE 85645-0907', 4, 1, '2024-10-22 10:21:02', '2024-10-22 10:21:02'),
(24, 'ABC92ZR', 'cxn', 'online', 'Marguerite Adams', 'liam.leffler@strosin.info', '202.536.5236', '161 Vesta Trafficway\nEast Alaynaburgh, MS 19594', NULL, 2, '2024-10-22 10:21:02', '2024-10-22 10:21:02'),
(25, 'ABC85MP', 'clh', 'cod', 'Hillary Stehr', 'emmerich.rae@gmail.com', '947-315-4674', '4439 Olson Ways\nSibylview, MD 98125-9817', 5, 4, '2024-10-22 10:21:22', '2024-10-22 10:21:22'),
(26, 'ABC12AQ', 'clh', 'cod', 'Columbus Howell', 'ihaley@gmail.com', '+1.479.352.2576', '8351 Gutmann Light\nEast Camronside, MS 96719-1015', NULL, NULL, '2024-10-22 10:21:22', '2024-10-22 10:21:22'),
(27, 'ABC03LI', 'ghtc', 'cod', 'Kelsi Price', 'kreiger.shaina@hotmail.com', '(786) 826-0642', '65514 Zena Manors Suite 264\nPort Keshaun, CT 99990', 5, NULL, '2024-10-22 10:21:22', '2024-10-22 10:21:22'),
(28, 'ABC67ID', 'dgh', 'cod', 'Bobby King', 'burnice.lemke@mraz.info', '1-406-783-6632', '5195 Fernando Mountains Suite 198\nGleasonmouth, MS 67726-0976', NULL, 5, '2024-10-22 10:21:22', '2024-10-22 10:21:22'),
(29, 'ABC56WD', 'cxn', 'online', 'Freda Schuppe IV', 'cassandra79@yahoo.com', '726.898.3489', '421 Barton Plain\nWest Neoma, WY 12218', NULL, NULL, '2024-10-22 10:21:22', '2024-10-22 10:21:22'),
(30, 'ABC06AE', 'clh', 'online', 'Marlen Gislason', 'graham17@gmail.com', '(272) 247-2327', '38161 Roma Station Suite 190\nNew Meaghanside, ID 68310', NULL, NULL, '2024-10-22 10:21:39', '2024-10-22 10:21:39'),
(31, 'ABC96EW', 'dh', 'cod', 'Ms. Leda Doyle', 'qdietrich@smith.com', '239.470.9892', '71707 Little Neck Suite 863\nWest Sylviamouth, LA 06468-2671', 2, NULL, '2024-10-22 10:21:39', '2024-10-22 10:21:39'),
(32, 'ABC89CS', 'dh', 'online', 'Prof. Landen Hackett', 'qlarkin@yahoo.com', '(949) 313-1736', '5446 Giovanna Well\nSchulistbury, OR 18479-2517', 2, 4, '2024-10-22 10:21:39', '2024-10-22 10:21:39'),
(33, 'ABC22EY', 'dh', 'cod', 'Carmine Bauch', 'katelin78@stark.biz', '859-206-3714', '990 Stracke Groves Suite 620\nWest Alden, CO 57779-5579', NULL, NULL, '2024-10-22 10:21:39', '2024-10-22 10:21:39'),
(34, 'ABC02CQ', 'cxn', 'cod', 'Mr. Gavin Fritsch', 'ardella.quitzon@hotmail.com', '(909) 639-9857', '360 Jared Groves\nEast Dolly, AZ 32100-0963', NULL, 1, '2024-10-22 10:21:39', '2024-10-22 10:21:39'),
(35, 'ABC32GD', 'cxn', 'online', 'Bobby West', 'jarrell.denesik@harber.com', '870.323.6920', '981 Meghan Course Apt. 075\nRomainemouth, MS 92926-4936', NULL, NULL, '2024-10-22 10:22:20', '2024-10-22 10:22:20'),
(36, 'ABC56BA', 'cxn', 'cod', 'Mustafa Little', 'dortha43@yahoo.com', '(657) 421-8756', '65719 Jonatan Haven Suite 609\nCarolynfort, LA 30539-5323', NULL, NULL, '2024-10-22 10:22:20', '2024-10-22 10:22:20'),
(37, 'ABC97LY', 'ghtc', 'online', 'Prof. Anais Howe III', 'rachael.treutel@christiansen.net', '+1-734-790-9086', '2491 Jacobson Lane\nWest Kendrickmouth, OR 94062-1152', 2, 3, '2024-10-22 10:22:20', '2024-10-22 10:22:20'),
(38, 'ABC69JJ', 'dgh', 'cod', 'Ora Kassulke', 'balistreri.glenda@yahoo.com', '+1 (608) 989-7858', '73719 Krista Harbors\nBartonstad, MI 29568-3012', 1, 1, '2024-10-22 10:22:20', '2024-10-22 10:22:20'),
(39, 'ABC33RJ', 'dgh', 'online', 'Kristoffer Kulas', 'wilber.nienow@parker.com', '714-636-6451', '6532 Vivianne Canyon\nLubowitzview, WV 94010', NULL, 5, '2024-10-22 10:22:20', '2024-10-22 10:22:20'),
(40, 'ABC43SS', 'dgh', 'online', 'Scotty Hettinger', 'guy90@wunsch.com', '518.976.8222', '110 Myrl Lane\nLolafort, CA 35323', NULL, NULL, '2024-10-22 10:22:28', '2024-10-22 10:22:28'),
(41, 'ABC59OZ', 'dh', 'online', 'Osbaldo Bode', 'parker.augusta@yahoo.com', '1-947-340-4645', '56703 Rosalee Manors Suite 256\nLeschfurt, OK 37811', 4, NULL, '2024-10-22 10:22:28', '2024-10-22 10:22:28'),
(42, 'ABC52YY', 'cxn', 'cod', 'Prof. Ardith Grady', 'cali.oconner@lubowitz.com', '1-262-830-7449', '39581 Raynor Grove Apt. 002\nEast Trever, PA 08466', 4, 4, '2024-10-22 10:22:28', '2024-10-22 10:22:28'),
(43, 'ABC95PM', 'clh', 'online', 'Baby Daniel', 'elda22@yahoo.com', '+1-661-955-1616', '889 Jermey Stream\nPort Cynthia, IN 24186', NULL, 3, '2024-10-22 10:22:28', '2024-10-22 10:22:28'),
(44, 'ABC48ML', 'ghtc', 'online', 'Randall Schuster', 'mattie.ratke@gmail.com', '559-435-0274', '65697 Cassidy Road\nBeauborough, MO 82421-2902', 3, NULL, '2024-10-22 10:22:28', '2024-10-22 10:22:28'),
(45, 'ABC28UX', 'dh', 'cod', 'Mr. Jerome Streich', 'hermann.marcellus@oberbrunner.com', '1-323-926-7319', '9416 Lehner Meadows\nHerminiohaven, LA 81584-0771', NULL, NULL, '2024-10-22 10:23:28', '2024-10-22 10:23:28'),
(46, 'ABC09DV', 'ghtc', 'cod', 'Curt Torp', 'emorar@hotmail.com', '857.447.4669', '218 Robel View\nNew Aurelieton, NC 86522', NULL, 1, '2024-10-22 10:23:28', '2024-10-22 10:23:28'),
(47, 'ABC14MB', 'clh', 'online', 'Colby Hickle', 'noconnell@gmail.com', '279.730.1282', '506 Jairo Dam Suite 077\nPaulbury, LA 00515-4709', 2, 5, '2024-10-22 10:23:28', '2024-10-22 10:23:28'),
(48, 'ABC61WT', 'dgh', 'cod', 'Emmy White', 'zreichert@yahoo.com', '(859) 210-8853', '29193 Aleen Squares Apt. 346\nMayerbury, NJ 44092', 1, 2, '2024-10-22 10:23:28', '2024-10-22 10:23:28'),
(49, 'ABC44JA', 'dh', 'online', 'Mrs. Dorothy Hayes II', 'nichole03@hane.biz', '1-815-208-9743', '7269 Matilde Point\nNew Cyrusview, CT 19901', 1, 4, '2024-10-22 10:23:28', '2024-10-22 10:23:28'),
(50, 'ABC72QG', 'dgh', 'cod', 'Fatima Ryan DDS', 'pedro.aufderhar@kuphal.com', '1-458-405-6781', '86814 Wilmer Fork Suite 208\nWest Ismael, ID 12157-8070', NULL, 4, '2024-10-22 10:30:04', '2024-10-22 10:30:04'),
(51, 'ABC95II', 'dgh', 'cod', 'Mr. Ari Heaney I', 'witting.jimmy@hotmail.com', '1-878-317-4016', '9637 Aufderhar Brooks\nTaniachester, SC 36055', 3, NULL, '2024-10-22 10:30:04', '2024-10-22 10:30:04'),
(52, 'ABC82ZS', 'clh', 'cod', 'Julian Schmidt', 'hermann14@tillman.info', '+1-858-523-7312', '156 Doyle Manors Apt. 111\nNew Evelineview, HI 43012', 5, NULL, '2024-10-22 10:30:04', '2024-10-22 10:30:04'),
(53, 'ABC80WZ', 'clh', 'online', 'Vanessa Hudson V', 'johnny.zieme@gmail.com', '862.409.1423', '3098 Stiedemann Place\nHattieville, CO 59140-2145', 4, NULL, '2024-10-22 10:30:04', '2024-10-22 10:30:04'),
(54, 'ABC91IC', 'clh', 'cod', 'Prof. Carter Hodkiewicz Jr.', 'conroy.jose@yahoo.com', '1-956-447-4173', '71430 Electa Glens\nNew Jacey, NJ 01814', NULL, NULL, '2024-10-22 10:30:04', '2024-10-22 10:30:04'),
(55, 'ABC28OG', 'ghtc', 'cod', 'Haylie Streich Jr.', 'jamarcus.barrows@hotmail.com', '520.755.4166', '407 Kuhlman Well\nLake Helena, MA 28268-8208', 2, NULL, '2024-10-22 10:31:35', '2024-10-22 10:31:35'),
(56, 'ABC05RU', 'dh', 'online', 'Vincent Doyle', 'cassandre.rogahn@feil.com', '725-510-0495', '39836 Fermin Forks Suite 081\nAnitafurt, FL 19671', NULL, NULL, '2024-10-22 10:31:35', '2024-10-22 10:31:35'),
(57, 'ABC72IA', 'cxn', 'online', 'Mrs. Amie Johnston DVM', 'nash.wunsch@hand.info', '+19797558722', '574 Alf Extension Apt. 044\nEast Frankie, CA 36708-4252', NULL, 5, '2024-10-22 10:31:35', '2024-10-22 10:31:35'),
(58, 'ABC69TT', 'clh', 'cod', 'Pauline Upton', 'jaylen.beahan@bernier.com', '(283) 298-5637', '1039 Grimes Hill Suite 625\nLueilwitzside, CA 87098', NULL, NULL, '2024-10-22 10:31:35', '2024-10-22 10:31:35'),
(59, 'ABC75YG', 'cxn', 'online', 'Chasity Hodkiewicz V', 'hahn.lura@hotmail.com', '201-871-5241', '443 Tania Lane Suite 040\nAlberthaburgh, OK 30490', 3, NULL, '2024-10-22 10:31:35', '2024-10-22 10:31:35'),
(60, 'ABC65XL', 'dgh', 'online', 'Phyllis Hyatt', 'tristin58@gmail.com', '262.929.9860', '710 Bartell Island\nPort Elmore, NY 80509-9800', 2, 1, '2024-10-22 10:32:42', '2024-10-22 10:32:42'),
(61, 'ABC89CW', 'cxn', 'online', 'Ellen Rosenbaum III', 'mrippin@hotmail.com', '774-514-4497', '237 Theron Union\nStokesshire, TN 71329', NULL, 1, '2024-10-22 10:32:42', '2024-10-22 10:32:42'),
(62, 'ABC24RP', 'cxn', 'cod', 'Garret Keebler', 'nschumm@yahoo.com', '773-331-1133', '1703 Fay Villages\nDurganmouth, HI 49684', NULL, 4, '2024-10-22 10:32:42', '2024-10-22 10:32:42'),
(63, 'ABC96XU', 'ghtc', 'online', 'Mr. Modesto Hane DVM', 'lamar98@yahoo.com', '+1.252.257.1986', '35845 Candida Crest Apt. 573\nWest Genevieveside, KY 31322-2093', 4, 4, '2024-10-22 10:32:42', '2024-10-22 10:32:42'),
(64, 'ABC60PG', 'dgh', 'cod', 'Cole Ledner', 'lucio.rice@hotmail.com', '573-801-2288', '241 Bell Squares\nMarleeberg, AK 93036', 3, 3, '2024-10-22 10:32:42', '2024-10-22 10:32:42'),
(65, 'ABC22GP', 'ghtc', 'online', 'Leif Kuhic', 'stroman.randi@gmail.com', '+1.240.927.5360', '889 Bettie Corners\nLake Paul, OH 31569', NULL, NULL, '2024-10-22 10:34:29', '2024-10-22 10:34:29'),
(66, 'ABC66LT', 'clh', 'cod', 'Dr. Connie Kuvalis', 'rudy50@gmail.com', '501.464.5190', '50360 O\'Reilly Mount Apt. 843\nBellburgh, MA 14085', 3, NULL, '2024-10-22 10:34:29', '2024-10-22 10:34:29'),
(67, 'ABC72LN', 'clh', 'online', 'Dr. Laila Rau', 'terrill83@schneider.net', '(361) 844-2367', '40284 Balistreri Forges\nNew Lenore, UT 66461', NULL, 3, '2024-10-22 10:34:29', '2024-10-22 10:34:29'),
(68, 'ABC35YW', 'ghtc', 'cod', 'Bernice Kris', 'ivy.predovic@gmail.com', '+13126219121', '1062 Harber Roads\nTreutelmouth, NM 00511', 5, 4, '2024-10-22 10:34:29', '2024-10-22 10:34:29'),
(69, 'ABC20HT', 'dgh', 'cod', 'Marisa Glover', 'coleman.kshlerin@gmail.com', '470.258.2727', '908 Franecki Villages Suite 953\nPort Eula, PA 85095', NULL, NULL, '2024-10-22 10:34:29', '2024-10-22 10:34:29'),
(70, 'ABC40QW', 'dgh', 'online', 'Miss Melisa Stroman', 'joanny.leffler@dare.com', '612.243.8952', '11647 Angelo Spurs\nSchneiderfort, WA 17259', NULL, NULL, '2024-10-22 10:36:28', '2024-10-22 10:36:28'),
(71, 'ABC81GA', 'clh', 'cod', 'Johnson Stokes', 'rutherford.frank@bailey.com', '+1 (240) 883-6235', '1929 Klocko Hills Apt. 374\nHoegerstad, PA 56369-4110', 1, NULL, '2024-10-22 10:36:28', '2024-10-22 10:36:28'),
(72, 'ABC67CY', 'dgh', 'cod', 'Triston Erdman Jr.', 'will.darrell@hotmail.com', '+1-815-304-8969', '1142 Gerardo Avenue Apt. 395\nPort Callieshire, LA 81164', NULL, 3, '2024-10-22 10:36:28', '2024-10-22 10:36:28'),
(73, 'ABC20SN', 'dgh', 'cod', 'Cordia Schamberger', 'khansen@hotmail.com', '+1.928.404.9863', '20298 Berniece Cape Apt. 241\nNorth Kaceyfort, VT 12038', 4, NULL, '2024-10-22 10:36:28', '2024-10-22 10:36:28'),
(74, 'ABC72AC', 'dgh', 'cod', 'Mabelle Ritchie III', 'yschumm@gmail.com', '+1-563-741-4294', '5184 Oberbrunner Canyon\nMontanashire, VA 46425-1984', 1, 3, '2024-10-22 10:36:28', '2024-10-22 10:36:28'),
(75, 'ABC90QT', 'clh', 'cod', 'Solon Davis', 'nstreich@hotmail.com', '940-977-1003', '568 Summer Divide Suite 092\nWest Adonismouth, MN 45583', 5, NULL, '2024-10-22 10:37:31', '2024-10-22 10:37:31'),
(76, 'ABC32CO', 'cxn', 'online', 'Miss Laisha Spencer DVM', 'kilback.rosetta@vandervort.biz', '559-847-2460', '170 West Valley Suite 281\nWest Clinton, DC 06202', 5, NULL, '2024-10-22 10:37:31', '2024-10-22 10:37:31'),
(77, 'ABC12OV', 'dgh', 'cod', 'Mr. Tanner Dach III', 'runte.arturo@hauck.com', '541-762-6722', '9524 Emanuel Plains Suite 954\nLake Aimee, FL 24704', NULL, NULL, '2024-10-22 10:37:31', '2024-10-22 10:37:31'),
(78, 'ABC75GS', 'dh', 'cod', 'Miss Tracy Huels', 'schultz.pamela@gmail.com', '+1.531.826.1272', '71910 Orn Lights\nEast Yvonneborough, OH 87506', 2, 3, '2024-10-22 10:37:31', '2024-10-22 10:37:31'),
(79, 'ABC52AR', 'dgh', 'online', 'Miss Jackie Breitenberg', 'murray.boyd@yahoo.com', '1-469-395-7887', '808 Kreiger Brook Apt. 805\nTyreekshire, NV 15491-1425', 4, NULL, '2024-10-22 10:37:31', '2024-10-22 10:37:31'),
(80, 'ABC73GS', 'clh', 'online', 'Lela Erdman', 'lockman.jana@ferry.info', '518-940-2035', '8491 Waters Coves\nWest Theresafurt, WY 97134', NULL, NULL, '2024-10-22 10:38:47', '2024-10-22 10:38:47'),
(81, 'ABC25LL', 'cxn', 'online', 'Ms. Kiarra Ziemann', 'mayra46@hotmail.com', '+1-870-971-6269', '62259 Kulas Ferry\nSouth Talonchester, KY 33991', NULL, NULL, '2024-10-22 10:38:47', '2024-10-22 10:38:47'),
(82, 'ABC68CX', 'cxn', 'cod', 'Prof. Noemie Corkery', 'vmoen@hotmail.com', '+1 (724) 853-3466', '8625 Osinski Ridges Apt. 219\nWest Dejuanview, MN 98286', NULL, 5, '2024-10-22 10:38:47', '2024-10-22 10:38:47'),
(83, 'ABC25YV', 'dh', 'online', 'Kade Wisozk', 'greyson96@gmail.com', '309.557.6993', '64621 Sunny Fall\nEmersonchester, SD 12663-3409', NULL, 1, '2024-10-22 10:38:47', '2024-10-22 10:38:47'),
(84, 'ABC53YH', 'clh', 'online', 'Brandy Roob', 'selena71@gmail.com', '680.536.5854', '8267 Icie Divide Suite 919\nMargemouth, GA 09606', 1, 5, '2024-10-22 10:38:47', '2024-10-22 10:38:47'),
(85, 'ABC90QZ', 'dh', 'online', 'Agustin Howell', 'kertzmann.elza@kiehn.com', '1-804-399-8367', '845 Waters Mission\nPort Wilfridland, LA 20698', 2, NULL, '2024-10-22 10:39:25', '2024-10-22 10:39:25'),
(86, 'ABC75XB', 'clh', 'cod', 'Felicity Ryan', 'lolita76@brown.com', '781.240.8380', '99260 Dee Heights Suite 573\nElvisberg, PA 48106', NULL, NULL, '2024-10-22 10:39:25', '2024-10-22 10:39:25'),
(87, 'ABC74RB', 'clh', 'cod', 'Leann Denesik', 'wlueilwitz@gmail.com', '+1 (740) 699-0725', '37462 Boehm Lock Suite 378\nOrnshire, AK 62375-1767', 2, 2, '2024-10-22 10:39:25', '2024-10-22 10:39:25'),
(88, 'ABC05EW', 'ghtc', 'online', 'Prof. Ally Sawayn DDS', 'xpowlowski@hotmail.com', '608.494.5742', '1946 Octavia Lights Apt. 890\nPort Ashlynnchester, FL 32358-6638', NULL, 4, '2024-10-22 10:39:25', '2024-10-22 10:39:25'),
(89, 'ABC74TP', 'dh', 'online', 'Quinton Jaskolski', 'ben.corwin@hotmail.com', '(586) 886-1927', '801 Sandy Junctions Suite 847\nAmericoborough, ID 77664', NULL, NULL, '2024-10-22 10:39:25', '2024-10-22 10:39:25');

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
(10, 'aut', 'https://via.placeholder.com/640x480.png/005500?text=maiores', 601603, 1715512, 610581, 9, 2, 19, 2, 14, '2024-10-22 10:18:54', '2024-10-22 10:18:54'),
(11, 'et', 'https://via.placeholder.com/640x480.png/000077?text=sit', 641352, 821989, 811678, 1, 3, 21, 2, 11, '2024-10-22 10:18:54', '2024-10-22 10:18:54'),
(12, 'quod', 'https://via.placeholder.com/640x480.png/00ddcc?text=perferendis', 162168, 428258, 242384, 6, NULL, 25, 4, 1, '2024-10-22 10:18:54', '2024-10-22 10:18:54'),
(13, 'itaque', 'https://via.placeholder.com/640x480.png/00aaee?text=voluptas', 997135, 1022634, 501893, 4, NULL, 25, 3, 8, '2024-10-22 10:18:54', '2024-10-22 10:18:54'),
(14, 'voluptas', 'https://via.placeholder.com/640x480.png/005577?text=voluptate', 252218, 1373075, 663562, 6, 1, 26, 4, 6, '2024-10-22 10:21:02', '2024-10-22 10:21:02'),
(15, 'ut', 'https://via.placeholder.com/640x480.png/0077aa?text=et', 122594, 30240, 624259, 5, NULL, 18, 2, 2, '2024-10-22 10:21:02', '2024-10-22 10:21:02'),
(16, 'voluptas', 'https://via.placeholder.com/640x480.png/001199?text=quis', 368091, 1860267, 644006, 10, NULL, 25, 3, 13, '2024-10-22 10:21:02', '2024-10-22 10:21:02'),
(17, 'libero', 'https://via.placeholder.com/640x480.png/00aaee?text=animi', 832826, 1082251, 209136, 5, NULL, 22, 1, 6, '2024-10-22 10:21:02', '2024-10-22 10:21:02'),
(18, 'cum', 'https://via.placeholder.com/640x480.png/00bb33?text=et', 340939, 649365, 699095, 8, NULL, 18, 5, 12, '2024-10-22 10:21:02', '2024-10-22 10:21:02'),
(19, 'exercitationem', 'https://via.placeholder.com/640x480.png/00bbee?text=earum', 835423, 402152, 680991, 5, NULL, 21, 4, 23, '2024-10-22 10:21:22', '2024-10-22 10:21:22'),
(20, 'repellendus', 'https://via.placeholder.com/640x480.png/006688?text=incidunt', 568020, 1570578, 578147, 5, 5, 24, 4, 9, '2024-10-22 10:21:22', '2024-10-22 10:21:22'),
(21, 'voluptatem', 'https://via.placeholder.com/640x480.png/00ee99?text=est', 221211, 1325642, 642799, 8, NULL, 24, 5, 18, '2024-10-22 10:21:22', '2024-10-22 10:21:22'),
(22, 'ratione', 'https://via.placeholder.com/640x480.png/00ee22?text=quia', 283064, 524699, 561368, 2, NULL, 21, 5, 19, '2024-10-22 10:21:22', '2024-10-22 10:21:22'),
(23, 'est', 'https://via.placeholder.com/640x480.png/008866?text=laboriosam', 395321, 1039106, 836162, 4, NULL, 22, 5, 20, '2024-10-22 10:21:22', '2024-10-22 10:21:22'),
(24, 'in', 'https://via.placeholder.com/640x480.png/003399?text=ullam', 580350, 291084, 278663, 2, NULL, 19, 3, 26, '2024-10-22 10:21:39', '2024-10-22 10:21:39'),
(25, 'officiis', 'https://via.placeholder.com/640x480.png/004499?text=consequatur', 54352, 1442339, 661532, 7, 4, 19, 3, 19, '2024-10-22 10:21:39', '2024-10-22 10:21:39'),
(26, 'ut', 'https://via.placeholder.com/640x480.png/008833?text=quisquam', 468898, 1404303, 115548, 2, NULL, 18, 2, 22, '2024-10-22 10:21:39', '2024-10-22 10:21:39'),
(27, 'iusto', 'https://via.placeholder.com/640x480.png/005566?text=corporis', 740434, 1178590, 538918, 8, 2, 22, 5, 26, '2024-10-22 10:21:39', '2024-10-22 10:21:39'),
(28, 'omnis', 'https://via.placeholder.com/640x480.png/005588?text=aut', 680869, 1954024, 196555, 4, 3, 26, 3, 3, '2024-10-22 10:21:39', '2024-10-22 10:21:39'),
(29, 'voluptas', 'https://via.placeholder.com/640x480.png/004455?text=quo', 760504, 1754077, 260646, 2, NULL, 18, 3, 30, '2024-10-22 10:22:20', '2024-10-22 10:22:20'),
(30, 'reprehenderit', 'https://via.placeholder.com/640x480.png/002277?text=veniam', 791361, 1479128, 697628, 6, 2, 25, 2, 11, '2024-10-22 10:22:20', '2024-10-22 10:22:20'),
(31, 'itaque', 'https://via.placeholder.com/640x480.png/000033?text=recusandae', 684155, 1061862, 853024, 10, NULL, 22, 1, 26, '2024-10-22 10:22:20', '2024-10-22 10:22:20'),
(32, 'eaque', 'https://via.placeholder.com/640x480.png/009988?text=eos', 472442, 1522328, 500510, 8, 10, 25, 4, 19, '2024-10-22 10:22:20', '2024-10-22 10:22:20'),
(33, 'rerum', 'https://via.placeholder.com/640x480.png/002277?text=nesciunt', 284699, 1290240, 510808, 4, NULL, 19, 2, 9, '2024-10-22 10:22:20', '2024-10-22 10:22:20'),
(34, 'quia', 'https://via.placeholder.com/640x480.png/00ee99?text=sint', 95209, 491947, 859342, 6, 3, 19, 3, 38, '2024-10-22 10:22:28', '2024-10-22 10:22:28'),
(35, 'veritatis', 'https://via.placeholder.com/640x480.png/008899?text=omnis', 794079, 1137260, 500428, 3, NULL, 23, 4, 15, '2024-10-22 10:22:28', '2024-10-22 10:22:28'),
(36, 'aut', 'https://via.placeholder.com/640x480.png/007755?text=provident', 662552, 1747594, 503464, 2, 3, 24, 5, 21, '2024-10-22 10:22:28', '2024-10-22 10:22:28'),
(37, 'quo', 'https://via.placeholder.com/640x480.png/00ff77?text=ut', 835554, 1306434, 102462, 1, NULL, 21, 2, 16, '2024-10-22 10:22:28', '2024-10-22 10:22:28'),
(38, 'reiciendis', 'https://via.placeholder.com/640x480.png/00ee33?text=vitae', 857200, 423613, 263018, 3, 6, 22, 3, 1, '2024-10-22 10:22:28', '2024-10-22 10:22:28'),
(39, 'aspernatur', 'https://via.placeholder.com/640x480.png/009900?text=voluptates', 331883, 1423843, 679617, 5, NULL, 19, 5, 32, '2024-10-22 10:23:28', '2024-10-22 10:23:28'),
(40, 'maxime', 'https://via.placeholder.com/640x480.png/0044ee?text=rerum', 82466, 731659, 34793, 2, NULL, 19, 4, 21, '2024-10-22 10:23:28', '2024-10-22 10:23:28'),
(41, 'error', 'https://via.placeholder.com/640x480.png/000011?text=officia', 794728, 1544593, 841560, 5, 7, 26, 5, 23, '2024-10-22 10:23:28', '2024-10-22 10:23:28'),
(42, 'reiciendis', 'https://via.placeholder.com/640x480.png/0066ee?text=in', 739089, 987667, 234789, 3, 9, 20, 5, 21, '2024-10-22 10:23:28', '2024-10-22 10:23:28'),
(43, 'sequi', 'https://via.placeholder.com/640x480.png/008844?text=quas', 73025, 724239, 242305, 5, NULL, 25, 1, 39, '2024-10-22 10:23:28', '2024-10-22 10:23:28'),
(44, 'nostrum', 'https://via.placeholder.com/640x480.png/00ff66?text=exercitationem', 370775, 534883, 891121, 1, NULL, 19, 3, 24, '2024-10-22 10:30:03', '2024-10-22 10:30:03'),
(45, 'nam', 'https://via.placeholder.com/640x480.png/0066aa?text=atque', 469269, 1380641, 102461, 1, NULL, 21, 4, 31, '2024-10-22 10:30:03', '2024-10-22 10:30:03'),
(46, 'eligendi', 'https://via.placeholder.com/640x480.png/00aa66?text=deleniti', 519916, 289698, 883819, 3, 7, 19, 3, 28, '2024-10-22 10:30:03', '2024-10-22 10:30:03'),
(47, 'explicabo', 'https://via.placeholder.com/640x480.png/001100?text=eos', 128075, 1528200, 34312, 10, 3, 27, 3, 16, '2024-10-22 10:30:04', '2024-10-22 10:30:04'),
(48, 'eum', 'https://via.placeholder.com/640x480.png/00cc44?text=rerum', 20600, 1974553, 40554, 1, NULL, 27, 1, 18, '2024-10-22 10:30:04', '2024-10-22 10:30:04'),
(49, 'soluta', 'https://via.placeholder.com/640x480.png/003388?text=eos', 175556, 1149485, 804101, 9, NULL, 26, 2, 21, '2024-10-22 10:31:35', '2024-10-22 10:31:35'),
(50, 'expedita', 'https://via.placeholder.com/640x480.png/00ff88?text=cupiditate', 616388, 1078965, 627978, 5, NULL, 22, 2, 12, '2024-10-22 10:31:35', '2024-10-22 10:31:35'),
(51, 'eum', 'https://via.placeholder.com/640x480.png/009933?text=et', 390949, 1702375, 187508, 5, NULL, 19, 3, 46, '2024-10-22 10:31:35', '2024-10-22 10:31:35'),
(52, 'non', 'https://via.placeholder.com/640x480.png/0044dd?text=autem', 854349, 1659279, 51829, 9, NULL, 20, 5, 17, '2024-10-22 10:31:35', '2024-10-22 10:31:35'),
(53, 'sint', 'https://via.placeholder.com/640x480.png/0066ee?text=deleniti', 820490, 139605, 574113, 10, 1, 20, 4, 30, '2024-10-22 10:31:35', '2024-10-22 10:31:35'),
(54, 'vel', 'https://via.placeholder.com/640x480.png/0077dd?text=ut', 182929, 1572064, 339453, 2, NULL, 27, 2, 15, '2024-10-22 10:32:42', '2024-10-22 10:32:42'),
(55, 'eaque', 'https://via.placeholder.com/640x480.png/00ee88?text=nobis', 905075, 988829, 971186, 5, NULL, 25, 2, 59, '2024-10-22 10:32:42', '2024-10-22 10:32:42'),
(56, 'assumenda', 'https://via.placeholder.com/640x480.png/00ffff?text=blanditiis', 384783, 1668592, 918404, 7, 6, 26, 5, 36, '2024-10-22 10:32:42', '2024-10-22 10:32:42'),
(57, 'a', 'https://via.placeholder.com/640x480.png/0099ee?text=dignissimos', 24414, 1630554, 13240, 5, NULL, 19, 1, 10, '2024-10-22 10:32:42', '2024-10-22 10:32:42'),
(58, 'dolorem', 'https://via.placeholder.com/640x480.png/00ff33?text=debitis', 238070, 1481668, 703025, 6, NULL, 26, 2, 20, '2024-10-22 10:32:42', '2024-10-22 10:32:42'),
(59, 'voluptate', 'https://via.placeholder.com/640x480.png/004444?text=facilis', 217914, 1828452, 387292, 10, 6, 21, 2, 49, '2024-10-22 10:34:29', '2024-10-22 10:34:29'),
(60, 'aut', 'https://via.placeholder.com/640x480.png/0088ff?text=molestiae', 968317, 1448201, 525688, 4, NULL, 25, 4, 26, '2024-10-22 10:34:29', '2024-10-22 10:34:29'),
(61, 'odit', 'https://via.placeholder.com/640x480.png/003366?text=rerum', 436537, 254541, 619903, 8, 1, 18, 1, 31, '2024-10-22 10:34:29', '2024-10-22 10:34:29'),
(62, 'cumque', 'https://via.placeholder.com/640x480.png/00ffcc?text=atque', 124714, 1161588, 488192, 1, 9, 27, 1, 16, '2024-10-22 10:34:29', '2024-10-22 10:34:29'),
(63, 'cumque', 'https://via.placeholder.com/640x480.png/00aaaa?text=velit', 910052, 1841919, 585434, 8, NULL, 21, 1, 10, '2024-10-22 10:34:29', '2024-10-22 10:34:29'),
(64, 'est', 'https://via.placeholder.com/640x480.png/0099dd?text=vel', 516576, 1336036, 530207, 1, 8, 19, 2, 67, '2024-10-22 10:36:28', '2024-10-22 10:36:28'),
(65, 'reiciendis', 'https://via.placeholder.com/640x480.png/004477?text=nemo', 633441, 1398386, 551241, 1, NULL, 26, 5, 53, '2024-10-22 10:36:28', '2024-10-22 10:36:28'),
(66, 'sit', 'https://via.placeholder.com/640x480.png/004488?text=assumenda', 662728, 1570128, 636129, 1, NULL, 19, 3, 27, '2024-10-22 10:36:28', '2024-10-22 10:36:28'),
(67, 'sit', 'https://via.placeholder.com/640x480.png/001111?text=quia', 525557, 333029, 588702, 10, 8, 27, 1, 25, '2024-10-22 10:36:28', '2024-10-22 10:36:28'),
(68, 'dicta', 'https://via.placeholder.com/640x480.png/0077ff?text=rerum', 627670, 185925, 745522, 7, NULL, 20, 1, 45, '2024-10-22 10:36:28', '2024-10-22 10:36:28'),
(69, 'facere', 'https://via.placeholder.com/640x480.png/0033ee?text=corporis', 568205, 787900, 186946, 1, 6, 19, 5, 52, '2024-10-22 10:37:31', '2024-10-22 10:37:31'),
(70, 'beatae', 'https://via.placeholder.com/640x480.png/0077bb?text=repellendus', 758870, 281879, 395434, 6, 4, 26, 2, 47, '2024-10-22 10:37:31', '2024-10-22 10:37:31'),
(71, 'ipsam', 'https://via.placeholder.com/640x480.png/00dd00?text=dolor', 53103, 1188839, 672415, 7, 9, 20, 5, 74, '2024-10-22 10:37:31', '2024-10-22 10:37:31'),
(72, 'mollitia', 'https://via.placeholder.com/640x480.png/00ddbb?text=aliquid', 397847, 1915482, 47473, 1, 4, 24, 5, 39, '2024-10-22 10:37:31', '2024-10-22 10:37:31'),
(73, 'illo', 'https://via.placeholder.com/640x480.png/00bb44?text=voluptatum', 316535, 754950, 204241, 3, 6, 23, 2, 17, '2024-10-22 10:37:31', '2024-10-22 10:37:31'),
(74, 'vero', 'https://via.placeholder.com/640x480.png/00bb33?text=provident', 309392, 421585, 976239, 3, 6, 21, 1, 46, '2024-10-22 10:38:47', '2024-10-22 10:38:47'),
(75, 'alias', 'https://via.placeholder.com/640x480.png/00ccbb?text=vitae', 725653, 1835298, 595236, 9, 1, 20, 5, 18, '2024-10-22 10:38:47', '2024-10-22 10:38:47'),
(76, 'eos', 'https://via.placeholder.com/640x480.png/0055ee?text=quae', 142046, 255137, 527072, 7, 58, 20, 1, 14, '2024-10-22 10:38:47', '2024-10-22 10:38:47'),
(77, 'modi', 'https://via.placeholder.com/640x480.png/00ee77?text=et', 366213, 66943, 194930, 9, 4, 19, 2, 18, '2024-10-22 10:38:47', '2024-10-22 10:38:47'),
(78, 'veritatis', 'https://via.placeholder.com/640x480.png/000011?text=praesentium', 787252, 390553, 114258, 3, 59, 26, 3, 26, '2024-10-22 10:38:47', '2024-10-22 10:38:47'),
(79, 'animi', 'https://via.placeholder.com/640x480.png/0099ee?text=quis', 197009, 1870404, 649914, 9, 68, 19, 5, 39, '2024-10-22 10:39:25', '2024-10-22 10:39:25'),
(80, 'perferendis', 'https://via.placeholder.com/640x480.png/001144?text=cum', 808388, 952434, 948220, 10, 63, 18, 1, 1, '2024-10-22 10:39:25', '2024-10-22 10:39:25'),
(81, 'qui', 'https://via.placeholder.com/640x480.png/001155?text=ab', 707055, 1684955, 385873, 3, 10, 23, 5, 31, '2024-10-22 10:39:25', '2024-10-22 10:39:25'),
(82, 'in', 'https://via.placeholder.com/640x480.png/003344?text=rerum', 631630, 615868, 194811, 8, 58, 18, 3, 80, '2024-10-22 10:39:25', '2024-10-22 10:39:25'),
(83, 'aperiam', 'https://via.placeholder.com/640x480.png/003344?text=recusandae', 901207, 1674596, 663305, 7, 2, 21, 3, 80, '2024-10-22 10:39:25', '2024-10-22 10:39:25');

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
(16, 'https://via.placeholder.com/640x480.png/0099bb?text=products+harum', 1, 'image', 4, 2, '2024-10-22 10:21:39', '2024-10-22 10:21:39'),
(17, 'https://via.placeholder.com/640x480.png/0022bb?text=products+dolorum', 1, 'image', 10, 1, '2024-10-22 10:21:39', '2024-10-22 10:21:39'),
(18, 'https://via.placeholder.com/640x480.png/00ff88?text=products+repellendus', 1, 'video', 6, 4, '2024-10-22 10:21:39', '2024-10-22 10:21:39'),
(19, 'https://via.placeholder.com/640x480.png/002299?text=products+beatae', 1, 'image', 9, 5, '2024-10-22 10:21:39', '2024-10-22 10:21:39'),
(20, 'https://via.placeholder.com/640x480.png/001155?text=products+vel', 1, 'image', 2, 1, '2024-10-22 10:21:39', '2024-10-22 10:21:39'),
(21, 'https://via.placeholder.com/640x480.png/00bb00?text=products+doloremque', 1, 'image', 10, 3, '2024-10-22 10:21:39', '2024-10-22 10:21:39'),
(22, 'https://via.placeholder.com/640x480.png/00ee22?text=products+ea', 1, 'image', 7, 1, '2024-10-22 10:21:39', '2024-10-22 10:21:39'),
(23, 'https://via.placeholder.com/640x480.png/0000cc?text=products+ut', 1, 'video', 3, 3, '2024-10-22 10:21:39', '2024-10-22 10:21:39'),
(24, 'https://via.placeholder.com/640x480.png/003311?text=products+totam', 1, 'image', 6, 4, '2024-10-22 10:22:20', '2024-10-22 10:22:20'),
(25, 'https://via.placeholder.com/640x480.png/004466?text=products+est', 1, 'video', 7, 2, '2024-10-22 10:22:20', '2024-10-22 10:22:20'),
(26, 'https://via.placeholder.com/640x480.png/00ccbb?text=products+non', 1, 'image', 6, 5, '2024-10-22 10:22:20', '2024-10-22 10:22:20'),
(27, 'https://via.placeholder.com/640x480.png/002211?text=products+ut', 1, 'image', 3, 5, '2024-10-22 10:22:20', '2024-10-22 10:22:20'),
(28, 'https://via.placeholder.com/640x480.png/00ffcc?text=products+et', 1, 'video', 7, 5, '2024-10-22 10:22:20', '2024-10-22 10:22:20'),
(29, 'https://via.placeholder.com/640x480.png/0066aa?text=products+error', 1, 'image', 4, 1, '2024-10-22 10:22:20', '2024-10-22 10:22:20'),
(30, 'https://via.placeholder.com/640x480.png/001199?text=products+qui', 1, 'image', 9, 5, '2024-10-22 10:22:20', '2024-10-22 10:22:20'),
(31, 'https://via.placeholder.com/640x480.png/007766?text=products+non', 1, 'image', 10, 2, '2024-10-22 10:22:20', '2024-10-22 10:22:20'),
(32, 'https://via.placeholder.com/640x480.png/0099dd?text=products+optio', 1, 'image', 3, 2, '2024-10-22 10:22:20', '2024-10-22 10:22:20'),
(33, 'https://via.placeholder.com/640x480.png/00ccbb?text=products+doloremque', 1, 'image', 6, 1, '2024-10-22 10:22:20', '2024-10-22 10:22:20'),
(34, 'https://via.placeholder.com/640x480.png/006622?text=products+dolorum', 1, 'video', 5, 5, '2024-10-22 10:22:28', '2024-10-22 10:22:28'),
(35, 'https://via.placeholder.com/640x480.png/0044ff?text=products+consequatur', 1, 'image', 3, 2, '2024-10-22 10:22:28', '2024-10-22 10:22:28'),
(36, 'https://via.placeholder.com/640x480.png/00ee55?text=products+ut', 1, 'image', 8, 3, '2024-10-22 10:22:28', '2024-10-22 10:22:28'),
(37, 'https://via.placeholder.com/640x480.png/00aaee?text=products+consequatur', 1, 'video', 6, 2, '2024-10-22 10:22:28', '2024-10-22 10:22:28'),
(38, 'https://via.placeholder.com/640x480.png/00aa66?text=products+quis', 1, 'video', 4, 3, '2024-10-22 10:22:28', '2024-10-22 10:22:28'),
(39, 'https://via.placeholder.com/640x480.png/00ee99?text=products+ut', 1, 'video', 7, 3, '2024-10-22 10:22:28', '2024-10-22 10:22:28'),
(40, 'https://via.placeholder.com/640x480.png/00ffdd?text=products+porro', 1, 'image', 6, 1, '2024-10-22 10:22:28', '2024-10-22 10:22:28'),
(41, 'https://via.placeholder.com/640x480.png/008833?text=products+aut', 1, 'video', 6, 5, '2024-10-22 10:22:28', '2024-10-22 10:22:28'),
(42, 'https://via.placeholder.com/640x480.png/0055dd?text=products+unde', 1, 'image', 1, 5, '2024-10-22 10:22:28', '2024-10-22 10:22:28'),
(43, 'https://via.placeholder.com/640x480.png/00bb33?text=products+veniam', 1, 'image', 4, 3, '2024-10-22 10:22:28', '2024-10-22 10:22:28'),
(44, 'https://via.placeholder.com/640x480.png/009977?text=products+rem', 1, 'image', 10, 3, '2024-10-22 10:23:28', '2024-10-22 10:23:28'),
(45, 'https://via.placeholder.com/640x480.png/0044dd?text=products+id', 1, 'image', 2, 1, '2024-10-22 10:23:28', '2024-10-22 10:23:28'),
(46, 'https://via.placeholder.com/640x480.png/00bbaa?text=products+error', 1, 'video', 4, 2, '2024-10-22 10:23:28', '2024-10-22 10:23:28'),
(47, 'https://via.placeholder.com/640x480.png/0044ff?text=products+ad', 1, 'video', 9, 5, '2024-10-22 10:23:28', '2024-10-22 10:23:28'),
(48, 'https://via.placeholder.com/640x480.png/00dd44?text=products+quis', 1, 'video', 6, 5, '2024-10-22 10:23:28', '2024-10-22 10:23:28'),
(49, 'https://via.placeholder.com/640x480.png/0011dd?text=products+eos', 1, 'video', 3, 2, '2024-10-22 10:23:28', '2024-10-22 10:23:28'),
(50, 'https://via.placeholder.com/640x480.png/00ddaa?text=products+unde', 1, 'video', 8, 5, '2024-10-22 10:23:28', '2024-10-22 10:23:28'),
(51, 'https://via.placeholder.com/640x480.png/005533?text=products+hic', 1, 'image', 4, 1, '2024-10-22 10:23:28', '2024-10-22 10:23:28'),
(52, 'https://via.placeholder.com/640x480.png/001166?text=products+quidem', 1, 'video', 9, 1, '2024-10-22 10:23:28', '2024-10-22 10:23:28'),
(53, 'https://via.placeholder.com/640x480.png/0000cc?text=products+aut', 1, 'image', 2, 1, '2024-10-22 10:23:28', '2024-10-22 10:23:28'),
(54, 'https://via.placeholder.com/640x480.png/00bbff?text=products+voluptates', 1, 'video', 5, 4, '2024-10-22 10:30:04', '2024-10-22 10:30:04'),
(55, 'https://via.placeholder.com/640x480.png/005599?text=products+blanditiis', 1, 'image', 6, 3, '2024-10-22 10:30:04', '2024-10-22 10:30:04'),
(56, 'https://via.placeholder.com/640x480.png/00bb33?text=products+nihil', 1, 'video', 7, 5, '2024-10-22 10:30:04', '2024-10-22 10:30:04'),
(57, 'https://via.placeholder.com/640x480.png/005511?text=products+possimus', 1, 'video', 3, 2, '2024-10-22 10:30:04', '2024-10-22 10:30:04'),
(58, 'https://via.placeholder.com/640x480.png/0033dd?text=products+sed', 1, 'image', 5, 2, '2024-10-22 10:30:04', '2024-10-22 10:30:04'),
(59, 'https://via.placeholder.com/640x480.png/008811?text=products+in', 1, 'image', 2, 4, '2024-10-22 10:30:04', '2024-10-22 10:30:04'),
(60, 'https://via.placeholder.com/640x480.png/0044bb?text=products+illum', 1, 'image', 1, 3, '2024-10-22 10:30:04', '2024-10-22 10:30:04'),
(61, 'https://via.placeholder.com/640x480.png/00bbaa?text=products+tempore', 1, 'image', 3, 4, '2024-10-22 10:30:04', '2024-10-22 10:30:04'),
(62, 'https://via.placeholder.com/640x480.png/00eecc?text=products+a', 1, 'video', 4, 5, '2024-10-22 10:30:04', '2024-10-22 10:30:04'),
(63, 'https://via.placeholder.com/640x480.png/00ee00?text=products+quod', 1, 'image', 4, 1, '2024-10-22 10:30:04', '2024-10-22 10:30:04'),
(64, 'https://via.placeholder.com/640x480.png/009944?text=products+neque', 1, 'video', 7, 3, '2024-10-22 10:31:35', '2024-10-22 10:31:35'),
(65, 'https://via.placeholder.com/640x480.png/000000?text=products+qui', 1, 'image', 8, 1, '2024-10-22 10:31:35', '2024-10-22 10:31:35'),
(66, 'https://via.placeholder.com/640x480.png/00aa99?text=products+repellendus', 1, 'video', 6, 1, '2024-10-22 10:31:35', '2024-10-22 10:31:35'),
(67, 'https://via.placeholder.com/640x480.png/0022ff?text=products+deleniti', 1, 'image', 5, 3, '2024-10-22 10:31:35', '2024-10-22 10:31:35'),
(68, 'https://via.placeholder.com/640x480.png/00ee11?text=products+aut', 1, 'image', 7, 3, '2024-10-22 10:31:35', '2024-10-22 10:31:35'),
(69, 'https://via.placeholder.com/640x480.png/00aaee?text=products+natus', 1, 'video', 3, 1, '2024-10-22 10:31:35', '2024-10-22 10:31:35'),
(70, 'https://via.placeholder.com/640x480.png/00cccc?text=products+labore', 1, 'image', 9, 5, '2024-10-22 10:31:35', '2024-10-22 10:31:35'),
(71, 'https://via.placeholder.com/640x480.png/001122?text=products+a', 1, 'video', 8, 2, '2024-10-22 10:31:35', '2024-10-22 10:31:35'),
(72, 'https://via.placeholder.com/640x480.png/00aa22?text=products+illo', 1, 'video', 1, 1, '2024-10-22 10:31:35', '2024-10-22 10:31:35'),
(73, 'https://via.placeholder.com/640x480.png/00ccdd?text=products+nesciunt', 1, 'image', 8, 5, '2024-10-22 10:31:35', '2024-10-22 10:31:35'),
(74, 'https://via.placeholder.com/640x480.png/0044bb?text=products+nisi', 1, 'video', 7, 1, '2024-10-22 10:32:42', '2024-10-22 10:32:42'),
(75, 'https://via.placeholder.com/640x480.png/00aa77?text=products+suscipit', 1, 'image', 6, 4, '2024-10-22 10:32:42', '2024-10-22 10:32:42'),
(76, 'https://via.placeholder.com/640x480.png/00aa00?text=products+quia', 1, 'image', 3, 3, '2024-10-22 10:32:42', '2024-10-22 10:32:42'),
(77, 'https://via.placeholder.com/640x480.png/008888?text=products+porro', 1, 'video', 3, 4, '2024-10-22 10:32:42', '2024-10-22 10:32:42'),
(78, 'https://via.placeholder.com/640x480.png/00ddbb?text=products+qui', 1, 'video', 2, 1, '2024-10-22 10:32:42', '2024-10-22 10:32:42'),
(79, 'https://via.placeholder.com/640x480.png/009955?text=products+fugit', 1, 'video', 7, 2, '2024-10-22 10:32:42', '2024-10-22 10:32:42'),
(80, 'https://via.placeholder.com/640x480.png/00ff44?text=products+sed', 1, 'video', 5, 3, '2024-10-22 10:32:42', '2024-10-22 10:32:42'),
(81, 'https://via.placeholder.com/640x480.png/00cc88?text=products+laborum', 1, 'image', 10, 1, '2024-10-22 10:32:42', '2024-10-22 10:32:42'),
(82, 'https://via.placeholder.com/640x480.png/00bbdd?text=products+dolor', 1, 'image', 8, 3, '2024-10-22 10:32:42', '2024-10-22 10:32:42'),
(83, 'https://via.placeholder.com/640x480.png/003355?text=products+laboriosam', 1, 'image', 7, 5, '2024-10-22 10:32:42', '2024-10-22 10:32:42'),
(84, 'https://via.placeholder.com/640x480.png/0077aa?text=products+voluptatem', 1, 'video', 8, 1, '2024-10-22 10:34:29', '2024-10-22 10:34:29'),
(85, 'https://via.placeholder.com/640x480.png/00aa11?text=products+laboriosam', 1, 'image', 5, 5, '2024-10-22 10:34:29', '2024-10-22 10:34:29'),
(86, 'https://via.placeholder.com/640x480.png/00ccbb?text=products+eaque', 1, 'video', 5, 1, '2024-10-22 10:34:29', '2024-10-22 10:34:29'),
(87, 'https://via.placeholder.com/640x480.png/004433?text=products+dignissimos', 1, 'video', 1, 5, '2024-10-22 10:34:29', '2024-10-22 10:34:29'),
(88, 'https://via.placeholder.com/640x480.png/009944?text=products+vel', 1, 'image', 9, 2, '2024-10-22 10:34:29', '2024-10-22 10:34:29'),
(89, 'https://via.placeholder.com/640x480.png/000055?text=products+eveniet', 1, 'video', 8, 1, '2024-10-22 10:34:29', '2024-10-22 10:34:29'),
(90, 'https://via.placeholder.com/640x480.png/00bb11?text=products+facilis', 1, 'image', 7, 3, '2024-10-22 10:34:29', '2024-10-22 10:34:29'),
(91, 'https://via.placeholder.com/640x480.png/00ff11?text=products+quam', 1, 'image', 3, 1, '2024-10-22 10:34:29', '2024-10-22 10:34:29'),
(92, 'https://via.placeholder.com/640x480.png/007788?text=products+temporibus', 1, 'image', 8, 1, '2024-10-22 10:34:29', '2024-10-22 10:34:29'),
(93, 'https://via.placeholder.com/640x480.png/000000?text=products+occaecati', 1, 'image', 3, 4, '2024-10-22 10:34:29', '2024-10-22 10:34:29'),
(94, 'https://via.placeholder.com/640x480.png/008844?text=products+neque', 1, 'video', 5, 4, '2024-10-22 10:36:28', '2024-10-22 10:36:28'),
(95, 'https://via.placeholder.com/640x480.png/0055bb?text=products+veritatis', 1, 'video', 7, 4, '2024-10-22 10:36:28', '2024-10-22 10:36:28'),
(96, 'https://via.placeholder.com/640x480.png/0011aa?text=products+est', 1, 'image', 7, 3, '2024-10-22 10:36:28', '2024-10-22 10:36:28'),
(97, 'https://via.placeholder.com/640x480.png/000099?text=products+id', 1, 'video', 10, 2, '2024-10-22 10:36:28', '2024-10-22 10:36:28'),
(98, 'https://via.placeholder.com/640x480.png/00ee33?text=products+quaerat', 1, 'video', 9, 2, '2024-10-22 10:36:28', '2024-10-22 10:36:28'),
(99, 'https://via.placeholder.com/640x480.png/00ee44?text=products+rerum', 1, 'video', 2, 4, '2024-10-22 10:36:28', '2024-10-22 10:36:28'),
(100, 'https://via.placeholder.com/640x480.png/000033?text=products+ullam', 1, 'video', 2, 3, '2024-10-22 10:36:28', '2024-10-22 10:36:28'),
(101, 'https://via.placeholder.com/640x480.png/0033bb?text=products+fuga', 1, 'video', 2, 3, '2024-10-22 10:36:28', '2024-10-22 10:36:28'),
(102, 'https://via.placeholder.com/640x480.png/00dd22?text=products+doloribus', 1, 'video', 1, 1, '2024-10-22 10:36:28', '2024-10-22 10:36:28'),
(103, 'https://via.placeholder.com/640x480.png/006699?text=products+atque', 1, 'video', 2, 4, '2024-10-22 10:36:28', '2024-10-22 10:36:28'),
(104, 'https://via.placeholder.com/640x480.png/0000bb?text=products+molestiae', 1, 'video', 9, 3, '2024-10-22 10:37:31', '2024-10-22 10:37:31'),
(105, 'https://via.placeholder.com/640x480.png/00bbcc?text=products+neque', 1, 'video', 8, 1, '2024-10-22 10:37:31', '2024-10-22 10:37:31'),
(106, 'https://via.placeholder.com/640x480.png/007733?text=products+culpa', 1, 'video', 3, 2, '2024-10-22 10:37:31', '2024-10-22 10:37:31'),
(107, 'https://via.placeholder.com/640x480.png/00bb44?text=products+voluptatibus', 1, 'video', 2, 5, '2024-10-22 10:37:31', '2024-10-22 10:37:31'),
(108, 'https://via.placeholder.com/640x480.png/00aa11?text=products+id', 1, 'video', 8, 1, '2024-10-22 10:37:31', '2024-10-22 10:37:31'),
(109, 'https://via.placeholder.com/640x480.png/000033?text=products+cumque', 1, 'video', 6, 2, '2024-10-22 10:37:31', '2024-10-22 10:37:31'),
(110, 'https://via.placeholder.com/640x480.png/003388?text=products+est', 1, 'video', 1, 1, '2024-10-22 10:37:31', '2024-10-22 10:37:31'),
(111, 'https://via.placeholder.com/640x480.png/001188?text=products+quia', 1, 'video', 3, 5, '2024-10-22 10:37:31', '2024-10-22 10:37:31'),
(112, 'https://via.placeholder.com/640x480.png/004444?text=products+sed', 1, 'image', 1, 4, '2024-10-22 10:37:31', '2024-10-22 10:37:31'),
(113, 'https://via.placeholder.com/640x480.png/004433?text=products+vel', 1, 'image', 2, 3, '2024-10-22 10:37:31', '2024-10-22 10:37:31'),
(114, 'https://via.placeholder.com/640x480.png/001188?text=products+est', 1, 'image', 2, 1, '2024-10-22 10:38:47', '2024-10-22 10:38:47'),
(115, 'https://via.placeholder.com/640x480.png/007711?text=products+error', 1, 'image', 3, 5, '2024-10-22 10:38:47', '2024-10-22 10:38:47'),
(116, 'https://via.placeholder.com/640x480.png/003311?text=products+doloribus', 1, 'video', 5, 3, '2024-10-22 10:38:47', '2024-10-22 10:38:47'),
(117, 'https://via.placeholder.com/640x480.png/002233?text=products+dolores', 1, 'video', 6, 4, '2024-10-22 10:38:47', '2024-10-22 10:38:47'),
(118, 'https://via.placeholder.com/640x480.png/005566?text=products+possimus', 1, 'video', 8, 1, '2024-10-22 10:38:47', '2024-10-22 10:38:47'),
(119, 'https://via.placeholder.com/640x480.png/000011?text=products+sit', 1, 'image', 8, 1, '2024-10-22 10:38:47', '2024-10-22 10:38:47'),
(120, 'https://via.placeholder.com/640x480.png/00ee11?text=products+beatae', 1, 'image', 6, 2, '2024-10-22 10:38:47', '2024-10-22 10:38:47'),
(121, 'https://via.placeholder.com/640x480.png/006633?text=products+sit', 1, 'image', 6, 4, '2024-10-22 10:38:47', '2024-10-22 10:38:47'),
(122, 'https://via.placeholder.com/640x480.png/00bbdd?text=products+voluptatem', 1, 'image', 7, 3, '2024-10-22 10:38:47', '2024-10-22 10:38:47'),
(123, 'https://via.placeholder.com/640x480.png/00ccaa?text=products+nisi', 1, 'video', 1, 1, '2024-10-22 10:38:47', '2024-10-22 10:38:47'),
(124, 'https://via.placeholder.com/640x480.png/007766?text=products+quidem', 1, 'video', 7, 4, '2024-10-22 10:39:25', '2024-10-22 10:39:25'),
(125, 'https://via.placeholder.com/640x480.png/0077aa?text=products+fugiat', 1, 'video', 5, 3, '2024-10-22 10:39:25', '2024-10-22 10:39:25'),
(126, 'https://via.placeholder.com/640x480.png/00ff44?text=products+sint', 1, 'image', 5, 5, '2024-10-22 10:39:25', '2024-10-22 10:39:25'),
(127, 'https://via.placeholder.com/640x480.png/001155?text=products+ea', 1, 'video', 8, 3, '2024-10-22 10:39:25', '2024-10-22 10:39:25'),
(128, 'https://via.placeholder.com/640x480.png/004411?text=products+suscipit', 1, 'video', 2, 1, '2024-10-22 10:39:25', '2024-10-22 10:39:25'),
(129, 'https://via.placeholder.com/640x480.png/00dd11?text=products+enim', 1, 'video', 3, 2, '2024-10-22 10:39:25', '2024-10-22 10:39:25'),
(130, 'https://via.placeholder.com/640x480.png/00aa22?text=products+quas', 1, 'image', 10, 2, '2024-10-22 10:39:25', '2024-10-22 10:39:25'),
(131, 'https://via.placeholder.com/640x480.png/00ff66?text=products+et', 1, 'video', 6, 1, '2024-10-22 10:39:25', '2024-10-22 10:39:25'),
(132, 'https://via.placeholder.com/640x480.png/004488?text=products+labore', 1, 'image', 5, 1, '2024-10-22 10:39:25', '2024-10-22 10:39:25'),
(133, 'https://via.placeholder.com/640x480.png/00ddee?text=products+iusto', 1, 'video', 8, 1, '2024-10-22 10:39:25', '2024-10-22 10:39:25');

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
(12, 3, 'Arne Rowe', 'Explicabo voluptates aut et. Quos animi tempore aut consequatur rerum. Voluptatem eos nihil et ut sunt rerum voluptas.', '2024-10-22 10:30:04', '2024-10-22 10:30:04', NULL),
(13, 4, 'Kristian Zulauf', 'Dolorem et nulla similique culpa quo incidunt. Qui animi in eos delectus illum temporibus ratione. Nihil libero rerum et incidunt est incidunt. Earum laborum reiciendis aut harum rerum.', '2024-10-22 10:30:04', '2024-10-22 10:30:04', NULL),
(14, 1, 'Miss Ressie Smitham', 'Qui quisquam soluta ratione iste vel. Ipsam quam error pariatur optio velit. Aperiam vitae et cupiditate.', '2024-10-22 10:30:04', '2024-10-22 10:30:04', NULL),
(15, 1, 'Michaela Bergstrom PhD', 'Id laboriosam qui repellat modi ipsa enim molestiae et. Ea est perspiciatis harum dolorem omnis repellat sunt sequi.', '2024-10-22 10:30:04', '2024-10-22 10:30:04', NULL),
(16, 1, 'Marcos Reilly II', 'Placeat fugit praesentium sed qui error maiores. Quis repellat at eos ab.', '2024-10-22 10:31:35', '2024-10-22 10:31:35', NULL),
(17, 4, 'Dr. Selena Cummings DDS', 'Voluptatibus quaerat ipsa maiores vero in. Eveniet asperiores quam quis magnam et cum ea. Modi esse ut deserunt sed voluptas corrupti recusandae.', '2024-10-22 10:31:35', '2024-10-22 10:31:35', NULL),
(18, 1, 'Miss Dovie Brakus I', 'Fugit doloremque deleniti qui incidunt qui. Quia eveniet natus praesentium commodi.', '2024-10-22 10:31:35', '2024-10-22 10:31:35', NULL),
(19, 2, 'Will Gleichner', 'Unde temporibus quod est dolores laboriosam omnis. Quis dolorum minus impedit laborum quisquam.', '2024-10-22 10:31:35', '2024-10-22 10:31:35', NULL),
(20, 1, 'Era Corwin', 'Quia quasi blanditiis qui quisquam est id deserunt. Eos sapiente placeat ipsam repudiandae. Rerum rerum et laudantium sed. Eos esse nobis occaecati rem iste et eligendi.', '2024-10-22 10:31:35', '2024-10-22 10:31:35', NULL),
(21, 1, 'Fermin Mraz V', 'Porro voluptatem earum asperiores deserunt corrupti maxime deserunt qui. Illum sed doloremque quia quia excepturi. Ea non sit et aliquid excepturi consequatur a. Aut et laudantium corrupti quidem.', '2024-10-22 10:32:42', '2024-10-22 10:32:42', NULL),
(22, 2, 'Yasmeen Kunze', 'Ratione quod voluptas ratione rerum. Incidunt et quod ea magni omnis dignissimos omnis. Tempore illum itaque exercitationem ea dolores dolore qui.', '2024-10-22 10:32:42', '2024-10-22 10:32:42', NULL),
(23, 2, 'Eldon Hermiston', 'Dolor quis quia suscipit rerum animi et. Et cupiditate fugit facilis quos soluta quis repellendus.', '2024-10-22 10:32:42', '2024-10-22 10:32:42', NULL),
(24, 3, 'Stacy Corkery', 'Tenetur culpa velit veniam. Delectus tempora voluptate dolor dicta et laudantium. Pariatur voluptatem illo tempora ducimus mollitia. Enim odio fuga iusto quis eius.', '2024-10-22 10:32:42', '2024-10-22 10:32:42', NULL),
(25, 3, 'Prof. Annalise Leffler', 'Animi dolor est id veritatis quo tempore autem. Dolorem et provident aut ipsa quos ut. Dolore tempore odit ut est et minima.', '2024-10-22 10:32:42', '2024-10-22 10:32:42', NULL),
(26, 5, 'Anabel Gaylord', 'Impedit maiores id earum quasi omnis et. Porro cum nam aliquam. Aperiam non id nulla. Natus quae doloribus qui molestiae et dolores.', '2024-10-22 10:34:29', '2024-10-22 10:34:29', NULL),
(27, 4, 'Adele Fahey', 'Sit repudiandae odio quia illum. Voluptatum id est ab aspernatur earum.', '2024-10-22 10:34:29', '2024-10-22 10:34:29', NULL),
(28, 3, 'Rocky Pacocha DDS', 'Et deserunt sunt laudantium nam eos dolor. Ut eos maiores quia beatae qui amet. Assumenda saepe quibusdam animi voluptatem eum numquam. Dolores quia atque aut magni perspiciatis nemo voluptas.', '2024-10-22 10:34:29', '2024-10-22 10:34:29', NULL),
(29, 3, 'Tony Bergnaum', 'Voluptates error assumenda aut veritatis quisquam non et. Dolores nisi enim ut voluptatum sunt eos. Consectetur alias accusamus sunt quas voluptatem maiores. Qui nesciunt et expedita et.', '2024-10-22 10:34:29', '2024-10-22 10:34:29', NULL),
(30, 5, 'Kenna Wilkinson', 'Voluptate dicta nihil eveniet ea reiciendis enim et. Non placeat facere velit sit. Dolor et quod aut earum aspernatur.', '2024-10-22 10:34:29', '2024-10-22 10:34:29', NULL),
(31, 3, 'Clotilde Donnelly', 'Magnam eos inventore ab cum nisi. Quam dolor molestias et non sed vero quidem. Cupiditate quo enim eaque magni aut.', '2024-10-22 10:36:28', '2024-10-22 10:36:28', NULL),
(32, 4, 'Ana Runolfsson', 'Rerum omnis deserunt est. Nobis minima laudantium dignissimos aut. Iusto dignissimos debitis vero vel temporibus.', '2024-10-22 10:36:28', '2024-10-22 10:36:28', NULL),
(33, 2, 'Art Borer', 'Quisquam eaque voluptates excepturi sapiente voluptates sequi quis. Facere odit esse quia est velit officia. Animi rem molestiae quia nisi sit est corrupti.', '2024-10-22 10:36:28', '2024-10-22 10:36:28', NULL),
(34, 1, 'Jovanny Hamill', 'Sit et ut ex vel magni quo consequatur pariatur. Corrupti qui qui fuga. Similique est rerum qui non. Aut dolore a officiis.', '2024-10-22 10:36:28', '2024-10-22 10:36:28', NULL),
(35, 2, 'Laron Koelpin', 'Inventore delectus non reiciendis ut qui corporis error. Aut quasi aut neque omnis facilis vel quam. Nobis qui qui dignissimos culpa maxime. Voluptas voluptatem quo delectus tenetur tenetur ea ut.', '2024-10-22 10:36:28', '2024-10-22 10:36:28', NULL),
(36, 2, 'Michel Berge', 'Doloremque molestiae maiores in dignissimos odit. Enim repudiandae numquam explicabo saepe qui quis error eligendi.', '2024-10-22 10:37:31', '2024-10-22 10:37:31', NULL),
(37, 3, 'Sabina Adams', 'Eaque et optio consequatur laboriosam qui. Minima mollitia inventore harum aut nobis qui sint at. Et nobis quam et earum autem omnis.', '2024-10-22 10:37:31', '2024-10-22 10:37:31', NULL),
(38, 1, 'Keagan Parisian', 'Voluptas labore ut vero nisi enim corporis. Dolores quia voluptatibus dicta numquam sapiente vitae qui. Autem autem ab illo itaque aut aut.', '2024-10-22 10:37:31', '2024-10-22 10:37:31', NULL),
(39, 1, 'Dr. Valentin Dibbert Sr.', 'Voluptatem qui omnis omnis numquam. Et modi magni ut nemo inventore vero non pariatur. Doloremque autem similique ut et in aut. Qui illo molestiae sunt ipsam.', '2024-10-22 10:37:31', '2024-10-22 10:37:31', NULL),
(40, 2, 'Vicenta Bauch', 'Accusamus esse cumque ad error doloremque suscipit. Dolor adipisci a odio aut at. Amet et ut harum minus minus hic fugit. Neque ut et at fuga veritatis doloribus dolorem.', '2024-10-22 10:37:31', '2024-10-22 10:37:31', NULL),
(41, 4, 'Mr. Kip Langworth', 'Voluptatem nihil deserunt officiis libero voluptatem labore. Distinctio eius quae ut fugiat error. Laboriosam occaecati id ipsum sit alias sed veniam quo. Est rerum aut eaque qui qui tempora.', '2024-10-22 10:38:47', '2024-10-22 10:38:47', NULL),
(42, 3, 'Gerald Grant', 'Ut animi dolorem similique vel quaerat earum dolorum. Fuga architecto reprehenderit sed et qui quis quidem ducimus.', '2024-10-22 10:38:47', '2024-10-22 10:38:47', NULL),
(43, 5, 'Lacey Ankunding', 'Illo molestiae aut molestiae. Earum facilis voluptatum rerum commodi. Qui molestiae consectetur ut exercitationem voluptatibus beatae. Quod assumenda eos voluptatem est consequatur nisi.', '2024-10-22 10:38:47', '2024-10-22 10:38:47', NULL),
(44, 1, 'Patsy Kutch', 'Explicabo dolores et doloremque aut dolor ea. Veniam aperiam fugiat error consequatur pariatur distinctio rerum. Qui ipsa quia totam similique id minus. Tempora at est repellat iste fuga vitae.', '2024-10-22 10:38:47', '2024-10-22 10:38:47', NULL),
(45, 4, 'Zakary Bradtke', 'Doloribus est nihil molestiae quidem non fuga sed. Est laborum rem et accusantium. Unde quibusdam ipsam impedit et minima dolor voluptatum.', '2024-10-22 10:38:47', '2024-10-22 10:38:47', NULL),
(46, 5, 'Dr. Nathanial Nikolaus Jr.', 'Repellendus numquam sit non reprehenderit velit qui est. Sed sit quo vero sequi. Modi natus dolore molestiae vero voluptates.', '2024-10-22 10:39:25', '2024-10-22 10:39:25', NULL),
(47, 2, 'Mark Hoeger', 'Qui doloremque ratione laudantium dicta qui. Dolores neque dolore ad. Omnis quae amet nam vero ut.', '2024-10-22 10:39:25', '2024-10-22 10:39:25', NULL),
(48, 5, 'Dr. Tanya Schultz PhD', 'Non eaque voluptate dolor aut vel et. Earum maxime vel laborum doloribus enim. Alias incidunt maxime ratione aliquid.', '2024-10-22 10:39:25', '2024-10-22 10:39:25', NULL),
(49, 3, 'Delta Osinski Sr.', 'Eum consequatur voluptatem voluptas totam deserunt est quis dolor. Aut vitae pariatur aliquam doloribus laboriosam qui repudiandae. Voluptas molestiae minima repellendus totam ab quia beatae. Ut quam voluptatem rerum odio.', '2024-10-22 10:39:25', '2024-10-22 10:39:25', NULL),
(50, 5, 'Shaun Kling', 'Qui aut sit sapiente aut cum qui quia nam. Rem ut dolorum enim et qui. Assumenda dolores sit officiis soluta. Ratione est sit voluptatibus.', '2024-10-22 10:39:25', '2024-10-22 10:39:25', NULL);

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
(13, 2, 'Non beatae molestias sequi esse sed.', 'Consequatur sunt deserunt labore incidunt soluta vero est. Et voluptates et et dolores illum et sit veniam. Laudantium et voluptatum tempora dolor quos omnis esse.', 'https://via.placeholder.com/640x480.png/0066aa?text=photo_libaries+sunt', 'Omnis eligendi velit occaecati et. Non voluptas quo nihil. Quas accusantium sit eveniet fugit.', '2024-10-22 10:31:35', '2024-10-22 10:31:35'),
(14, 5, 'Voluptatibus eum quis aut aut.', 'Accusantium amet et enim velit ut. Quibusdam excepturi tempora consectetur et sequi reprehenderit aut. Itaque voluptatem rem ipsum vero est eius.', 'https://via.placeholder.com/640x480.png/00dd55?text=photo_libaries+incidunt', 'Quis sit eius sed ea omnis. Quia provident fuga neque est qui ipsum quae.', '2024-10-22 10:31:35', '2024-10-22 10:31:35'),
(15, 2, 'Odio vitae cupiditate debitis consectetur consequuntur est quaerat natus.', 'Nihil sit optio minima. Et atque dolore error. Culpa accusantium neque nostrum sed. Est dolorem reiciendis illo et et.', 'https://via.placeholder.com/640x480.png/001177?text=photo_libaries+reiciendis', 'Molestiae cumque explicabo autem quam officiis. In et quia odit expedita. Et dolor ipsa qui.', '2024-10-22 10:31:35', '2024-10-22 10:31:35'),
(16, 3, 'Voluptatem itaque nihil doloribus doloremque corrupti optio.', 'Sed nihil sit ab. Animi qui sapiente mollitia libero officiis vel. Sed unde officia quae aliquid officia harum dicta non. Voluptas vel dolores aut veritatis voluptatibus ut.', 'https://via.placeholder.com/640x480.png/00ee77?text=photo_libaries+tempore', 'Quis fugiat est vel natus sapiente. Eos velit aut ut sit voluptatem eum sint.', '2024-10-22 10:31:35', '2024-10-22 10:31:35'),
(17, 4, 'Minima iure voluptas quis.', 'Asperiores ut voluptas minima consequuntur blanditiis libero. Magni nisi modi quidem repellendus cupiditate deserunt sapiente natus. A minima possimus quo amet non molestias.', 'https://via.placeholder.com/640x480.png/001155?text=photo_libaries+quia', 'Culpa et exercitationem doloremque ea blanditiis sit. Tempore iure vero veritatis et saepe.', '2024-10-22 10:32:42', '2024-10-22 10:32:42'),
(18, 3, 'Excepturi nihil sit accusantium ut velit aut.', 'Fugit quia explicabo facilis odit. Dolorum quibusdam doloremque aut rerum non vitae et. Harum sint praesentium voluptatem et laborum quo. Dicta tempora autem consequatur aliquam harum est.', 'https://via.placeholder.com/640x480.png/00aa33?text=photo_libaries+sapiente', 'Rem perspiciatis tempora nulla ut velit nisi. Iste laborum atque dolorum at ab.', '2024-10-22 10:32:42', '2024-10-22 10:32:42'),
(19, 3, 'Placeat recusandae optio deserunt velit distinctio.', 'Ut recusandae quia fugit fugiat ipsum. Eum totam non iure eos velit nesciunt quia.', 'https://via.placeholder.com/640x480.png/00ffbb?text=photo_libaries+atque', 'Facilis qui nihil laudantium ut sint. Molestias ut vel provident consequatur.', '2024-10-22 10:32:42', '2024-10-22 10:32:42'),
(20, 2, 'Magnam molestiae veniam veritatis a.', 'Aut ipsa earum eos fugit consequatur nesciunt. Aut non explicabo itaque quia quod. Sit voluptas eius nemo doloribus aut minus.', 'https://via.placeholder.com/640x480.png/00ee99?text=photo_libaries+in', 'Quod qui qui fugiat occaecati. Illum saepe molestiae quam quibusdam distinctio.', '2024-10-22 10:32:42', '2024-10-22 10:32:42'),
(21, 3, 'Non laborum itaque ut sequi qui.', 'Sequi tempora eum consequatur ut architecto ab ex. Vero odio accusamus explicabo ex vitae qui voluptatem eos. Nostrum sit aliquam quos sequi incidunt similique harum.', 'https://via.placeholder.com/640x480.png/00ddbb?text=photo_libaries+necessitatibus', 'Qui quo et nemo ipsum. Aut ut iusto eos.', '2024-10-22 10:32:42', '2024-10-22 10:32:42'),
(22, 5, 'Molestiae necessitatibus odit alias ea vel quia.', 'Possimus reiciendis molestiae aut impedit aut et. Totam quia fugiat consectetur officia non nemo aut. Recusandae magnam vero ut placeat quas.', 'https://via.placeholder.com/640x480.png/00dd77?text=photo_libaries+quod', 'Quos laborum accusantium rem animi. Doloribus sit dolorum facilis neque. Officia qui eum molestiae.', '2024-10-22 10:34:29', '2024-10-22 10:34:29'),
(23, 5, 'Ut iste dolorem dolores ut rerum.', 'Et reprehenderit molestiae officiis labore ea unde. Quidem vel veritatis natus sit. Delectus quia a quia dolorem molestiae consequatur.', 'https://via.placeholder.com/640x480.png/008855?text=photo_libaries+et', 'Vitae animi molestiae optio sit. Autem vel odit quisquam sed.', '2024-10-22 10:34:29', '2024-10-22 10:34:29'),
(24, 4, 'Mollitia et animi odio laboriosam voluptatem sapiente magni.', 'Dolores magni et aut error provident at eaque. Molestiae ipsum excepturi sit eum vitae esse vel. Omnis voluptates quisquam optio.', 'https://via.placeholder.com/640x480.png/0055bb?text=photo_libaries+eos', 'Hic unde temporibus quasi. Et possimus molestiae et harum. Porro alias ipsa nam.', '2024-10-22 10:34:29', '2024-10-22 10:34:29'),
(25, 2, 'Harum accusantium maxime numquam eaque.', 'Modi eos debitis eum et laborum recusandae quia. Ut quis autem sed voluptatibus. Dolores ullam atque reiciendis. Omnis optio quasi quod at quia quia.', 'https://via.placeholder.com/640x480.png/008800?text=photo_libaries+modi', 'Fugiat nulla ipsum voluptatem sunt. Ea fugit est ea quas eum.', '2024-10-22 10:34:29', '2024-10-22 10:34:29'),
(26, 3, 'Perferendis quidem magni molestias impedit.', 'Ad omnis quia hic. Blanditiis voluptatem est corrupti ipsum. Vel aut deleniti aut consequatur quis quam. Adipisci consequatur enim assumenda.', 'https://via.placeholder.com/640x480.png/00ff55?text=photo_libaries+officiis', 'Voluptas rerum quaerat quia ea voluptas. Et modi consequatur magnam.', '2024-10-22 10:34:29', '2024-10-22 10:34:29'),
(27, 2, 'Corrupti nobis recusandae ducimus.', 'Alias molestias placeat et repellendus eius. Qui et et porro quo earum repellat consequatur. Aliquam ducimus libero accusamus eos quas est dicta omnis.', 'https://via.placeholder.com/640x480.png/000055?text=photo_libaries+aut', 'In recusandae asperiores odit voluptas modi. Eaque ut consequatur est beatae quos totam.', '2024-10-22 10:36:28', '2024-10-22 10:36:28'),
(28, 4, 'Exercitationem nihil quis molestias.', 'Autem quia facilis laborum dolores consequuntur nesciunt. Voluptas dolores non optio mollitia temporibus quos animi.', 'https://via.placeholder.com/640x480.png/0000ee?text=photo_libaries+illum', 'Deleniti eum ex rerum voluptas ullam. Expedita magni suscipit mollitia sit tempore in et.', '2024-10-22 10:36:28', '2024-10-22 10:36:28'),
(29, 4, 'Quo eos eligendi molestiae sapiente sapiente voluptas accusamus.', 'Tempore iure animi doloribus quibusdam. Et dolore quia dignissimos minima dolor voluptas. Sequi sed aut totam nisi. Aut est et magni officiis odio qui.', 'https://via.placeholder.com/640x480.png/002244?text=photo_libaries+cupiditate', 'Molestiae dignissimos alias nemo soluta adipisci rerum enim. Quidem et quia laudantium.', '2024-10-22 10:36:28', '2024-10-22 10:36:28'),
(30, 5, 'Repellat voluptatem autem quod facilis quo eius quis.', 'Expedita quidem quibusdam ut et. Rerum enim eos consequuntur vel voluptatem id. Consequatur sunt dolor ea molestias.', 'https://via.placeholder.com/640x480.png/0066ff?text=photo_libaries+molestiae', 'Quas quia aut saepe aliquid facilis non iusto. Dolor voluptatum dicta alias omnis qui rerum iusto.', '2024-10-22 10:36:28', '2024-10-22 10:36:28'),
(31, 3, 'Vel soluta repellat autem quas ut assumenda.', 'Aliquid excepturi similique et animi laboriosam excepturi quae dolores. Velit vitae consequatur fuga voluptates consectetur. Totam quos odit omnis. Exercitationem alias fugiat nulla dolorum iste.', 'https://via.placeholder.com/640x480.png/00dd11?text=photo_libaries+cumque', 'Beatae sint dolor sit eaque. Qui vero distinctio laborum quaerat. Perferendis non iusto iure sit.', '2024-10-22 10:36:28', '2024-10-22 10:36:28'),
(32, 1, 'Non sed velit laborum soluta.', 'Facere earum sequi deleniti vitae animi suscipit. Voluptatem et voluptas voluptatem necessitatibus laborum ut incidunt. Ea aut quidem ipsum tenetur sint occaecati incidunt.', 'https://via.placeholder.com/640x480.png/00aa00?text=photo_libaries+corporis', 'Excepturi asperiores consequuntur quod quo. Fuga ad est ipsa hic voluptates.', '2024-10-22 10:37:31', '2024-10-22 10:37:31'),
(33, 1, 'Fugit consequuntur et labore sint nihil reiciendis.', 'Doloremque et itaque deserunt. Expedita ipsam voluptatem atque ad.', 'https://via.placeholder.com/640x480.png/007744?text=photo_libaries+maxime', 'Optio pariatur optio qui optio veniam. Reprehenderit vero magnam eum. Porro eum repellendus in.', '2024-10-22 10:37:31', '2024-10-22 10:37:31'),
(34, 4, 'Quo rerum beatae deleniti.', 'Earum deserunt numquam error quia facilis et. Placeat quia ea in alias. Nemo asperiores nisi voluptas occaecati.', 'https://via.placeholder.com/640x480.png/003311?text=photo_libaries+ea', 'Ut et atque enim reiciendis at rem. Et consequatur vitae sunt earum.', '2024-10-22 10:37:31', '2024-10-22 10:37:31'),
(35, 4, 'Hic voluptas dolores rem est ut.', 'Asperiores debitis molestiae optio enim atque neque veritatis. Perspiciatis dicta magni non aut ut aspernatur et.', 'https://via.placeholder.com/640x480.png/00bb22?text=photo_libaries+animi', 'Non sint sint sit aut commodi autem. Delectus pariatur voluptatum et repudiandae.', '2024-10-22 10:37:31', '2024-10-22 10:37:31'),
(36, 3, 'Unde occaecati sequi at non voluptatum sunt.', 'Inventore est dolorum expedita harum quia. Voluptas magnam praesentium sit quos quam culpa. Facilis odit est saepe est accusamus deserunt sint. Laborum dolores ut sunt alias illo quisquam saepe.', 'https://via.placeholder.com/640x480.png/0077dd?text=photo_libaries+nemo', 'At sint ea id temporibus autem eaque. Aperiam esse nihil vel sit est.', '2024-10-22 10:37:31', '2024-10-22 10:37:31'),
(37, 2, 'Et quae nihil quae velit sit vitae sunt.', 'Reprehenderit et nostrum deleniti magni molestiae dolorem voluptas qui. Sed sapiente consectetur animi velit.', 'https://via.placeholder.com/640x480.png/0033dd?text=photo_libaries+dignissimos', 'Quo sapiente dolorem excepturi ut consequatur. Commodi sunt odit qui odit eos accusantium.', '2024-10-22 10:38:47', '2024-10-22 10:38:47'),
(38, 1, 'Autem dolorem et eos aut odio assumenda.', 'Rerum aut ut ut sed quia commodi sit. Eos laborum id fugit magnam omnis sit qui. Laborum sed et qui repudiandae quia nesciunt.', 'https://via.placeholder.com/640x480.png/00bb66?text=photo_libaries+tenetur', 'Cupiditate eum fuga sed. Autem aut et commodi in neque sequi. Libero quia sequi est.', '2024-10-22 10:38:47', '2024-10-22 10:38:47'),
(39, 1, 'Sunt reprehenderit esse rerum.', 'Vel deserunt autem odio ratione corporis praesentium. Nihil ea quisquam consequatur autem quia. Doloribus ut pariatur iusto in adipisci. Nisi animi fugit ad iusto maxime id.', 'https://via.placeholder.com/640x480.png/00ff66?text=photo_libaries+provident', 'Ea rerum quas vitae voluptatem. Minima ut perferendis ipsum quis.', '2024-10-22 10:38:47', '2024-10-22 10:38:47'),
(40, 5, 'Repellendus possimus at cupiditate dolorum labore.', 'Aliquid dolor fuga necessitatibus sed. Asperiores dolorem tenetur ex. Vel asperiores iusto officiis in. Architecto libero ratione magni cupiditate commodi. Qui quam cum aliquam impedit officia.', 'https://via.placeholder.com/640x480.png/00bbcc?text=photo_libaries+modi', 'Soluta qui alias cum in unde. Odio dolor pariatur laudantium dignissimos facere ducimus id.', '2024-10-22 10:38:47', '2024-10-22 10:38:47'),
(41, 1, 'Ut optio consectetur ut vero vero quo.', 'Quo exercitationem veniam officia doloribus et ipsam. Tempora maiores ut pariatur. Inventore velit ex quos rerum qui doloribus. Ducimus unde voluptas quaerat sunt expedita consequuntur earum tempore.', 'https://via.placeholder.com/640x480.png/009977?text=photo_libaries+quos', 'Quia aut natus nesciunt non nihil est cum soluta. Cupiditate qui iure eius vero qui et suscipit.', '2024-10-22 10:38:47', '2024-10-22 10:38:47'),
(42, 3, 'Ut aperiam adipisci ab tempora expedita omnis et.', 'Qui vel et quis ut provident et est. Eum dolorum nihil labore ut. Possimus qui hic id dolorum cum. Libero omnis excepturi asperiores eos dolor impedit est.', 'https://via.placeholder.com/640x480.png/00ddcc?text=photo_libaries+possimus', 'Libero explicabo soluta id. Consequatur aut commodi rerum qui aut vitae soluta.', '2024-10-22 10:39:25', '2024-10-22 10:39:25'),
(43, 3, 'Temporibus dolores repellat molestias soluta et sequi est.', 'Id necessitatibus repellendus doloremque aspernatur aut qui totam. Voluptatem veritatis est tempore quia voluptas quas.', 'https://via.placeholder.com/640x480.png/00aa44?text=photo_libaries+nam', 'Praesentium ipsum atque ipsum minus nobis non nesciunt qui. Enim nihil libero harum enim et.', '2024-10-22 10:39:25', '2024-10-22 10:39:25'),
(44, 3, 'Et veniam ratione quisquam reiciendis eveniet.', 'Incidunt totam nam omnis omnis dolorem sed. Ut odio facilis molestiae exercitationem cupiditate in. Et quo neque harum aspernatur autem non nostrum est. Alias illum facilis dicta aut est.', 'https://via.placeholder.com/640x480.png/00ee77?text=photo_libaries+esse', 'Cum animi ut optio blanditiis beatae et. Aliquid quia rem id. Sint eos laboriosam ullam.', '2024-10-22 10:39:25', '2024-10-22 10:39:25'),
(45, 5, 'Tenetur voluptatem sed placeat repellendus mollitia amet dolorum.', 'Cupiditate placeat et eos in. Voluptatem aut distinctio dolorem voluptas iure. Vitae iste iusto doloremque totam et sed.', 'https://via.placeholder.com/640x480.png/00ee55?text=photo_libaries+voluptas', 'Voluptatem et a aut qui. Aut saepe voluptatem optio quibusdam. Beatae quia ea temporibus sint.', '2024-10-22 10:39:25', '2024-10-22 10:39:25'),
(46, 2, 'Dolore iusto voluptas illum debitis quaerat quia aut.', 'Et rerum debitis ratione reiciendis ea voluptas. Et qui blanditiis possimus nemo quae qui. Aut enim nisi ut rerum.', 'https://via.placeholder.com/640x480.png/00dd77?text=photo_libaries+et', 'Quas quo nemo aut porro soluta. Nobis voluptas iure praesentium. Quidem eum temporibus rem.', '2024-10-22 10:39:25', '2024-10-22 10:39:25');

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
(10, 'Aut.', 'Commodi numquam sint consectetur.', '', 8340342.00, 'Totam id ut distinctio voluptatum quas nisi quo illum aut.', 'Quisquam et et quasi sint ut consequatur. Quam est dolorum consequatur reprehenderit et distinctio quisquam velit. Quam maiores porro nesciunt in fugiat voluptatum. Perferendis aliquam nisi qui vitae autem autem. Eaque hic pariatur natus est error nobis.', 0, 'active', 'yes', 3, 5, '2024-10-22 09:40:04', '2024-10-22 09:40:04', NULL),
(58, 'aut', 'Voluptatem minus recusandae.', '', 4620811.00, 'Sint modi consequatur aliquam modi odio ducimus et molestiae sint optio.', 'Porro dolores quasi laboriosam quas. Commodi corporis natus ipsum reiciendis sint omnis culpa ea. Dolor cumque autem iste similique aut. Fugit nesciunt similique et molestiae non eos quas.', 0, 'active', 'no', 2, 4, '2024-10-22 10:37:31', '2024-10-22 10:37:31', NULL),
(59, 'magnam', 'Perferendis velit modi.', '', 5823672.00, 'Et et omnis esse voluptatem repudiandae consequatur voluptates qui.', 'Sunt ex cumque eveniet accusantium tempore placeat tempore. Commodi ut voluptatem fugiat deleniti doloribus dolor aperiam. Soluta sapiente aut qui inventore. Nemo est itaque molestiae sed.', 0, 'active', 'no', 1, 5, '2024-10-22 10:37:31', '2024-10-22 10:37:31', NULL),
(60, 'ducimus', 'Blanditiis qui.', '', 1195785.00, 'Quaerat voluptas aut libero vel aut quos commodi repudiandae et corrupti quis natus.', 'Qui ea a suscipit aut sit vero et. Culpa eligendi expedita omnis ad voluptas. Eum rem sunt voluptatem omnis velit voluptatem voluptas laborum.', 0, 'active', 'yes', 4, 5, '2024-10-22 10:38:47', '2024-10-22 10:38:47', NULL),
(61, 'est', 'Dignissimos saepe a corrupti.', '', 8578695.00, 'Pariatur inventore adipisci inventore ea corrupti minus dolorum deserunt perspiciatis culpa pariatur et dolorem.', 'Asperiores adipisci et omnis et magni nulla voluptatum. Praesentium qui sunt cupiditate officia nesciunt. Vel atque sunt ut voluptatum.', 0, 'active', 'no', 1, 6, '2024-10-22 10:38:47', '2024-10-22 10:38:47', NULL),
(62, 'porro', 'Eaque neque dicta aut.', '', 8799839.00, 'Qui quia facere iure ducimus laudantium ex ad officia laudantium qui sunt.', 'Ratione libero ut labore et blanditiis sequi. Qui perspiciatis commodi ut adipisci temporibus. Porro enim eos rerum eos optio. Perferendis labore est corporis et voluptas.', 0, 'active', 'yes', 3, 5, '2024-10-22 10:38:47', '2024-10-22 10:38:47', NULL),
(63, 'voluptatibus', 'Nemo nostrum et est.', '', 7982233.00, 'Non ipsam quibusdam similique eius dignissimos voluptate omnis eum sit dolores est eos dolor.', 'Mollitia sapiente quia omnis qui quia provident. Sint quia voluptatem odio non sed enim dolor. Ipsa non et amet excepturi quae. Excepturi quis voluptas dolores eligendi.', 0, 'active', 'no', 3, 2, '2024-10-22 10:38:47', '2024-10-22 10:38:47', NULL),
(64, 'dolore', 'Et voluptatem rerum.', '', 8037807.00, 'Dolorem consequatur adipisci sint ea quia sint iste est corrupti.', 'Veritatis nisi ipsa debitis dolor eius molestiae voluptatem. Laboriosam reiciendis modi omnis repudiandae est.', 0, 'active', 'yes', 5, 4, '2024-10-22 10:38:47', '2024-10-22 10:38:47', NULL),
(65, 'voluptates', 'Aut cum labore est perspiciatis.', '', 110511.00, 'Quia deserunt rerum ducimus et deserunt magnam vel tempora facilis rem ab voluptatem.', 'Facere illo non quia repellat ipsam sed eum consectetur. In est aut voluptas cupiditate ullam voluptatem. Et sed repudiandae culpa. Quaerat non voluptatem placeat ad.', 0, 'active', 'yes', 4, 4, '2024-10-22 10:38:47', '2024-10-22 10:38:47', NULL),
(66, 'ea', 'Molestias explicabo qui iusto.', '', 4836761.00, 'Vero cum eos est autem laborum quia illo molestiae.', 'Ipsam hic eveniet et nam dignissimos. Reiciendis dignissimos perferendis et id.', 0, 'active', 'no', 1, 6, '2024-10-22 10:38:47', '2024-10-22 10:38:47', NULL),
(67, 'sint', 'Repellat excepturi ea atque.', '', 6992281.00, 'Sed sunt nisi pariatur neque placeat mollitia dolor officiis quia qui.', 'Voluptas similique delectus maiores dolor possimus est praesentium. Rerum cum dignissimos quis. Provident omnis deserunt voluptatibus animi recusandae.', 0, 'active', 'no', 1, 5, '2024-10-22 10:38:47', '2024-10-22 10:38:47', NULL),
(68, 'tempore', 'Doloremque sed ut repudiandae.', '', 1225863.00, 'Ea vel aspernatur adipisci deserunt facere aperiam.', 'Blanditiis voluptatibus odit saepe consequuntur. Vero amet necessitatibus et possimus laboriosam culpa voluptas. Perferendis et id maiores est vel ea. Aperiam ea aliquam recusandae nesciunt dolores.', 0, 'active', 'yes', 4, 4, '2024-10-22 10:38:47', '2024-10-22 10:38:47', NULL),
(69, 'mollitia', 'Perspiciatis voluptatum delectus.', '', 6715675.00, 'Assumenda dolorum numquam repellat molestiae consequatur quae modi omnis voluptas.', 'Voluptatem quisquam aut a id doloremque enim. Aut ut harum incidunt optio iusto. Quidem aut labore dolore blanditiis non. Cupiditate vel sed nisi quisquam.', 0, 'active', 'yes', 5, 3, '2024-10-22 10:38:47', '2024-10-22 10:38:47', NULL),
(70, 'magni', 'Esse sit odit.', '', 3710624.00, 'Deleniti fuga iure tenetur quia voluptatem excepturi.', 'Minus similique aspernatur et consequatur minima illum. Repellat quibusdam neque enim. Molestias odit pariatur quibusdam inventore modi sed.', 0, 'active', 'no', 5, 2, '2024-10-22 10:39:25', '2024-10-22 10:39:25', NULL),
(71, 'voluptatum', 'Rerum qui voluptas.', '', 9962916.00, 'Voluptatem nulla at rerum hic eius voluptas nisi in et molestiae.', 'Eius sequi sapiente molestiae in quaerat aut. Maiores vitae nisi voluptatem. Quod possimus voluptatibus porro sed vel.', 0, 'active', 'no', 5, 6, '2024-10-22 10:39:25', '2024-10-22 10:39:25', NULL);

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
(10, '45'),
(11, '36'),
(12, '37'),
(13, '38'),
(14, '39'),
(15, '40'),
(16, '41'),
(17, '42'),
(18, '43'),
(19, '44'),
(20, '45');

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
