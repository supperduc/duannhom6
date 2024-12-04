<?php

namespace App\Helpers;

class GeoCodingService
{
    // API Key
    public static function getCoordinates($address)
    {
        // Tạo đường link request đến API Geocoding của OpenStreetMap
        $url = "https://nominatim.openstreetmap.org/search?format=json&q=" . urlencode($address);
        // Thiết lập đối tượng stream context với header User-Agent hợp lệ
        $options = [
            "http" => [
                "header" => "User-Agent: Web_ECommerce_Sneakers/1.0 (tuanphph43477@fpt.edu.vn)"
            ]
        ];
        // Gửi yêu cầu HTTP GET tới API với context
        $context = stream_context_create($options);
        // Lấy dữ liệu trả về từ API Geocoding
        $response = file_get_contents($url, false, $context);
        // Đọc dữ liệu trả về từ API
        $data = json_decode($response, true);

        // Lấy thông tin địa lý từ dữ liệu trả về
        return $data[0] ?? null;
    }

    // Hàm tính khoảng cách giữa hai điểm tọa độ dùng Haversine's formula
    public static function haversine($lat1, $lon1, $lat2, $lon2)
    {
        $earth_radius = 6378; // Bán kính trái đất tính theo km
        // Chuyển đổi tọa độ từ độ sang radians
        $lat1 = deg2rad($lat1);
        $lon1 = deg2rad($lon1);
        $lat2 = deg2rad($lat2);
        $lon2 = deg2rad($lon2);

        // Tính khoảng cách giữa hai điểm tọa độ
        $dlat = $lat2 - $lat1;
        $dlon = $lon2 - $lon1;

        // Công thức Haversine để tính khoảng cách theo km
        $a = sin($dlat / 2) * sin($dlat / 2) +
            cos($lat1) * cos($lat2) *
            sin($dlon / 2) * sin($dlon / 2);
        $c = 2 * atan2(sqrt($a), sqrt(1 - $a));

        return $earth_radius * $c; // Đơn vị: km
    }
}
