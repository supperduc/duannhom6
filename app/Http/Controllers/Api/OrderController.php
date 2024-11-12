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
    public function store(Request $request)
    {
      // Tạo đơn hàng mới
        $order = Order::create([
            'payment_method' => $request->payment_method,
            'name' => $request->name,
            'phone' => $request->phone,
            'address' => $request->address,
            'email' => $request->email,
            'user_id' => $request->user_id,
            'status' => 'cxn',  // Trạng thái mặc định khi tạo mới
            'order_code' => 'ORD-' . strtoupper(uniqid()), // Tạo mã đơn hàng
            'date' => now(), // Thời gian tạo đơn hàng
            'discount_id' => null, // Bạn có thể thêm logic cho mã giảm giá nếu cần
            'order_price' => 0, // Tổng giá trị đơn hàng, có thể tính sau
        ]);

        // Lấy tất cả các mục từ giỏ hàng của người dùng
        $cartItems = Cart::where('user_id', $request->user_id)->get();

        // Tính tổng giá trị đơn hàng
        $orderPrice = $cartItems->sum('total_price');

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

        // Cập nhật tổng giá trị đơn hàng vào bảng orders
        $order->update(['order_price' => $orderPrice]);

        // Xóa các mục trong bảng cart của người dùng sau khi đã chuyển vào order_items
        Cart::where('user_id', $request->user_id)->delete();

        return response()->json([
            'message' => 'Order created and items added to order_items successfully',
            'order' => $order,
            'cart' => $cartItems
        ], 200);
    }
    public function filter(Request $request)
    {
        // Khởi tạo query từ model Order
        $query = Order::query();

        // Lọc theo order_code nếu có trong request
        if ($request->has('order_code') && $request->order_code !== null) {
            $query->where('order_code', 'like', '%' . $request->order_code . '%');
        }

        // Lọc theo status nếu có trong request
        if ($request->has('status') && $request->status !== null) {
            $query->where('status', $request->status);
        }

        // Lọc theo payment_method nếu có trong request
        if ($request->has('payment_method') && $request->payment_method !== null) {
            $query->where('payment_method', $request->payment_method);
        }

        // Lọc theo name nếu có trong request
        if ($request->has('name') && $request->name !== null) {
            $query->where('name', 'like', '%' . $request->name . '%');
        }

        // Lọc theo email nếu có trong request
        if ($request->has('email') && $request->email !== null) {
            $query->where('email', 'like', '%' . $request->email . '%');
        }

        // Lọc theo phone nếu có trong request
        if ($request->has('phone') && $request->phone !== null) {
            $query->where('phone', 'like', '%' . $request->phone . '%');
        }

        // Lọc theo address nếu có trong request
        if ($request->has('address') && $request->address !== null) {
            $query->where('address', 'like', '%' . $request->address . '%');
        }

        // Lọc theo order_price nếu có trong request
        if ($request->has('order_price') && $request->order_price !== null) {
            $query->where('order_price', $request->order_price);
        }

        // Lấy kết quả cuối cùng sau khi đã lọc
        $orders = $query->get();

        return response()->json([
            'message' => 'Filtered orders retrieved successfully',
            'orders' => $orders
        ], 200);
    }
    
    
}
