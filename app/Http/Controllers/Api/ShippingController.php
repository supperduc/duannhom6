<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Helpers\GeoCodingService;
use App\Models\Address;
use Illuminate\Http\Request;
use App\Models\Order;
use App\Models\OrderItem;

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

        // Lấy id đơn hàng
        $order_id = $request->input('order_id');

        // Lấy thông tin đơn hàng
        $order = Order::find($order_id);
        if (!$order) {
            return response()->json(['error' => 'Đơn hàng không tồn tại.'], 404);
        }

        // Lấy giá của đơn hàng
        $order_price = $order->order_price;

        // Tính tổng số lượng sản phẩm từ các đơn hàng con trong 1 đơn hàng
        $total_quantity = OrderItem::where('order_id', $order_id)->sum('quantity');

        // Tính phí vận chuyển
        $base_fee = 10000; // phí mặc định

        // Kiểm tra khoảng cách và tính phí vận chuyển
        if ($distance <= 5) {
            $shipping_fee = $base_fee;
        } elseif ($distance > 5 && $distance <= 10) {
            // Trên 5km đến 10km
            $shipping_fee = 15000;
        } elseif ($distance > 10 && $distance <= 20) {
            // Trên 10km đến 20km
            $shipping_fee = 20000;
        } elseif ($distance > 20 && $distance <= 50) {
            // Ngoại thành
            $shipping_fee = 30000;
        } elseif ($distance > 50) {
            // Liên tỉnh
            $shipping_fee = 40000;
        }

        // Cứ thêm mỗi 1 sản phẩm sẽ tăng thêm 500 phí vận chuyển
        $add_quantity = 500;
        $shipping_fee += $total_quantity * $add_quantity;

        // Kiểm tra miễn phí vận chuyển
        if ($order_price >= 5000000 || $total_quantity >= 5) {
            // Miễn phí vận chuyển cho đơn hàng có giá từ 5.000.000 vnd hoặc có tổng số lượng từ 5 sản phẩm trở lên
            $shipping_fee = 0;
        }

        // Phí vận chuyển tối đa 50000
        $max_fee = 50000;

        if ($shipping_fee > $max_fee) {
            $shipping_fee = $max_fee;
        }

        return response()->json([
            'message' => 'Khoảng cách từ kho tới địa chỉ: ' . $address->getFullAddress() . ' và giá phí vận chuyển',
            'distance' => $distance,
            'shipping_fee' => $shipping_fee
        ]);
    }
}
