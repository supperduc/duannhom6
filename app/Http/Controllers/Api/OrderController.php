<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Order;
use Illuminate\Http\Request;

class OrderController extends Controller
{
    // Hiển thị danh sách đơn hàng
    public function index()
    {
        $orders = Order::with('items')->get(); // Lấy danh sách đơn hàng kèm theo các mục hàng
        return response()->json($orders);
    }

    // Hiển thị chi tiết đơn hàng
    public function show($id)
    {
        $order = Order::with('items')->findOrFail($id); // Lấy thông tin đơn hàng kèm theo các mục hàng
        return response()->json($order);
    }

    // Cập nhật trạng thái đơn hàng
    public function updateStatus(Request $request, $id)
    {
        // Xác thực dữ liệu đầu vào
        $request->validate([
            'status' => 'required|string',
        ]);

        // Tìm đơn hàng và cập nhật trạng thái
        $order = Order::findOrFail($id);
        $order->status = $request->input('status');
        $order->save();

        // Trả về phản hồi thành công
        return response()->json([
            'message' => 'Trạng thái đơn hàng đã được cập nhật.',
            'order' => $order,
        ]);
    }
}
