<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Order;
use App\Models\Cart;
use App\Models\OrderItem;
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
    public function update(Request $request, $id)
    {
        // Tìm đơn hàng theo ID
        $order = Order::find($id);
        if (!$order) {
            return response()->json(['error' => 'Order not found'], 404);
        }

        

        // Cập nhật chỉ các trường cần thiết trong order
        $order->update($request->only(['payment_method', 'name', 'phone', 'address', 'user_id']));

        // Lấy dữ liệu từ bảng cart theo user_id của order
        $cartItems = Cart::where('user_id', $order->user_id)->get();

        // Thêm từng mục trong cart vào bảng order_items
        foreach ($cartItems as $cartItem) {
            OrderItem::create([
                'order_id' => $order->id,
                'product_id' => $cartItem->product_id,
                'color' => $cartItem->color,
                'size' => $cartItem->size,
                'price' => $cartItem->price,
                'quantity' => $cartItem->quantity,
                'total_price' => $cartItem->total_price,
            ]);
        }

        return response()->json([
            'message' => 'Order updated and items added to order_items successfully',
            'order' => $order,
            'cart' => $cartItems
        ], 200);
    }
    
}
