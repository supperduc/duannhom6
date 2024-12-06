<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Helpers\GeoCodingService;
use App\Models\Address;
use Illuminate\Http\Request;

class ShippingController extends Controller
{
    public function calculateFeeForOrder(Request $request)
    {
        // Lấy id địa chỉ người dùng
        $address_id = $request->input('address_id');
        $address = Address::find($address_id);

        if (!$address) {
            return response()->json(['error' => 'Địa chỉ không hợp lệ.'], 400);
        }

        // Lấy tọa độ của địa chỉ người dùng
        $coordinates = GeoCodingService::getCoordinates($address->getFullAddress());

        if (!$coordinates) {
            return response()->json(['error' => 'Không thể lấy tọa độ của địa chỉ.', 'data' => $address->getFullAddress()], 400);
        }

        // Tọa độ kho hàng
        $lat_kho = 21.0178909;
        $lon_kho = 105.721087; // Nam Từ Liêm, Hà Nội

        // Tính khoảng cách giữa kho và địa chỉ người dùng
        $distance = GeoCodingService::haversine($lat_kho, $lon_kho, $coordinates['lat'], $coordinates['lon']);

        // Áp dụng phí vận chuyển
        $base_fee = 10000;
        $rate_per_km = 2000;

        // Logic tính phí vận chuyển
        if ($distance <= 5) {
            $shipping_fee = $base_fee;  // Trong bán kính 5km sẽ chỉ lấy giá mặc định
        } elseif ($distance <= 10) {
            // Từ 10km trở lên sẽ mặc định là 20000
            $shipping_fee = $base_fee + 10000;
        } else {
        }

        // Phí vận chuyển tối đa 200000
        $max_fee = 200000;
        if ($shipping_fee > $max_fee) {
            $shipping_fee = $max_fee;
        }

        return response()->json([
            'distance' => $distance,
            'shipping_fee' => $shipping_fee
        ]);
    }
}
