<?php

namespace App\Http\Controllers;

use App\Models\Order;
use Illuminate\Http\Request;

class OrderController extends Controller
{
    public function index()
    {
        // Lấy tất cả các đơn hàng từ database
        $orders = Order::all();

        // Trả về view với danh sách đơn hàng
        return view('orders.index', compact('orders'));
    }
    public function show($id)
    {
        // Lấy chi tiết đơn hàng và các mục hàng đi kèm
        $order = Order::with('items')->findOrFail($id);

        // Trả về view với chi tiết đơn hàng và các mục hàng
        return view('orders.show', compact('order'));
    }
    public function editStatus($id)
    {
        // Lấy thông tin đơn hàng
        $order = Order::findOrFail($id);

        // Trả về view để chỉnh sửa trạng thái
        return view('orders.edit_status', compact('order'));
    }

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

        // Chuyển hướng về trang chi tiết với thông báo thành công
        return redirect()->route('orders.show', $id)->with('success', 'Trạng thái đơn hàng đã được cập nhật.');
    }
}
