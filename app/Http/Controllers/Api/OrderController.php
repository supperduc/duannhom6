<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Order;
use App\Models\Cart;
use App\Models\VariantProduct;
use App\Models\OrderItem;
use Illuminate\Http\Request;

class OrderController extends Controller
{
    // Hiển thị danh sách đơn hàng
    public function index(Request $request)
    {
        $query = Order::query();

        // Kiểm tra nếu có `key` trong request
        if ($request->has('key')) {
            $key = $request->input('key');

            // Tìm kiếm từ khóa trong các trường khác nhau
            $query->where(function ($q) use ($key) {
                $q->where('order_code', 'LIKE', '%' . $key . '%')
                    ->orWhere('status', 'LIKE', '%' . $key . '%')
                    ->orWhere('payment_method', 'LIKE', '%' . $key . '%')
                    ->orWhere('name', 'LIKE', '%' . $key . '%')

                    ->orWhere('phone', 'LIKE', '%' . $key . '%')
                    ->orWhere('address', 'LIKE', '%' . $key . '%')
                    ->orWhere('order_price', 'LIKE', '%' . $key . '%');
            });
        }

        // Lấy danh sách các đơn hàng đã được lọc
        $orders = $query->get();

        return response()->json($orders, 200);
    }


    // Hiển thị chi tiết đơn hàng
    public function show($id)
    {
        $order = Order::with('items')->findOrFail($id); // Lấy thông tin đơn hàng kèm theo các mục hàng
        return response()->json($order, 200);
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
        return response()->json($order, 200);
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
            // Tìm sản phẩm trong bảng variant_products
            $variant = VariantProduct::where('product_id', $cartItem->product_id)
                ->where('color', $cartItem->color)
                ->where('size', $cartItem->size)
                ->first();

            if ($variant) {
                // Kiểm tra tồn kho
                if ($variant->stock < $cartItem->quantity) {
                    return response()->json([
                        'error' => 'Sản phẩm không đủ hàng tồn kho',
                        'variant_id' => $variant->id
                    ], 400);
                }

                // Trừ tồn kho
                $variant->update([
                    'stock' => $variant->stock - $cartItem->quantity
                ]);
            }

            // Tạo dòng mới trong bảng order_items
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
            'order' => $order,
            'cart' => $cartItems
        ], 200);
    }
}
