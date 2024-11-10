<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Http\Resources\CartResourceApi;
use App\Models\Cart;
use App\Models\User;
use Illuminate\Http\Request;

class CartApiController extends Controller
{
    /**
     * Lấy giỏ hàng của người dùng dựa trên user_id.
     */
    public function getCartByUserId($userId)
    {
        // Lấy tất cả các sản phẩm trong giỏ hàng của người dùng dựa trên user_id
        $cartItems = Cart::where('user_id', $userId)->get();

        // Kiểm tra nếu giỏ hàng rỗng
        if ($cartItems->isEmpty()) {
            return response()->json([
                'success' => false,
                'message' => 'Giỏ hàng của người dùng này trống'
            ], 404);
        }

        return response()->json([
            'success' => true,
            'cartItems' => $cartItems
        ]);
    }

    /**
     * Hiển thị danh sách sản phẩm trong giỏ hàng, hỗ trợ tìm kiếm theo tên người dùng.
     */
    public function index(Request $request)
    {
        $query = Cart::query();

        // Kiểm tra nếu có tham số 'user_name' trong yêu cầu
        if ($request->has('user_name')) {
            $userName = $request->input('user_name');

            // Tìm người dùng theo tên và lấy tất cả các giỏ hàng của người dùng đó
            $query->whereHas('user', function($query) use ($userName) {
                $query->where('name', 'LIKE', '%' . $userName . '%');
            });
        }

        $cartItems = $query->get();

        return CartResourceApi::collection($cartItems);
    }

    // Các phương thức khác như store, show, update, destroy không thay đổi

    public function store(Request $request)
    {
        $validatedData = $request->validate([
            'user_id' => 'required|integer',
            'product_id' => 'required|integer',
            'color' => 'nullable|string',
            'size' => 'nullable|string',
            'quantity' => 'required|integer',
            'price' => 'required|numeric',
        ]);

        // Kiểm tra xem có sản phẩm nào giống hệt trong giỏ hàng của người dùng chưa
        $cartItem = Cart::where('user_id', $validatedData['user_id'])
                        ->where('product_id', $validatedData['product_id'])
                        ->where('color', $validatedData['color'])
                        ->where('size', $validatedData['size'])
                        ->first();

        if ($cartItem) {
            // Nếu sản phẩm đã tồn tại với cùng biến thể, tăng số lượng
            $cartItem->quantity += $validatedData['quantity'];
            $cartItem->total_price = $cartItem->quantity * $cartItem->price;
            $cartItem->save();
        } else {
            // Nếu chưa có sản phẩm với biến thể giống nhau, tạo sản phẩm mới
            $validatedData['total_price'] = $validatedData['quantity'] * $validatedData['price'];
            $cartItem = Cart::create($validatedData);
        }

        return new CartResourceApi($cartItem);
    }

    /**
     * Hiển thị thông tin chi tiết sản phẩm trong giỏ hàng dựa trên id.
     */
    public function show($id)
    {
        $cartItem = Cart::find($id);

        if (!$cartItem) {
            return response()->json(['message' => 'Item not found'], 404);
        }

        return new CartResourceApi($cartItem);
    }

    /**
     * Cập nhật sản phẩm trong giỏ hàng.
     */
    public function update(Request $request, $id)
    {
        $cartItem = Cart::find($id);

        if (!$cartItem) {
            return response()->json(['message' => 'Item not found'], 404);
        }

        $validatedData = $request->validate([
            'user_id' => 'required|integer',
            'product_id' => 'required|integer',
            'color' => 'nullable|string',
            'size' => 'nullable|string',
            'quantity' => 'required|integer',
            'price' => 'required|numeric',
        ]);

        $validatedData['total_price'] = $validatedData['quantity'] * $validatedData['price'];
        $cartItem->update($validatedData);

        return new CartResourceApi($cartItem);
    }

    /**
     * Xóa sản phẩm khỏi giỏ hàng.
     */
    public function destroy($id)
    {
        $cartItem = Cart::find($id);

        if (!$cartItem) {
            return response()->json(['message' => 'Item not found'], 404);
        }

        $cartItem->delete();
        return response()->json(['message' => 'Item removed from cart successfully']);
    }
}
