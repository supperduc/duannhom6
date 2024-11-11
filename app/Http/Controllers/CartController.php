<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Cart;
use Illuminate\Http\Request;
use Symfony\Component\HttpFoundation\Response;

class CartController extends Controller
{
    /**
     * Cập nhật sản phẩm trong giỏ hàng.
     */
    public function update(Request $request, $id)
    {
        // Tìm kiếm sản phẩm trong giỏ hàng
        $cartItem = Cart::findOrFail($id);

        // Kiểm tra dữ liệu đầu vào
        $validatedData = $request->validate([
            'user_id' => 'required|integer',
            'product_id' => 'required|integer',
            'color' => 'nullable|string',
            'size' => 'nullable|string',
            'quantity' => 'required|integer',
            'price' => 'required|numeric',
        ]);

        // Kiểm tra xem có sản phẩm nào khác trong giỏ hàng có cùng product_id, color, và size
        $existingCartItem = Cart::where('user_id', $validatedData['user_id'])
            ->where('product_id', $validatedData['product_id'])
            ->where('color', $validatedData['color'])
            ->where('size', $validatedData['size'])
            ->where('id', '!=', $id) // Loại trừ sản phẩm hiện tại
            ->first();

        if ($existingCartItem) {
            // Nếu tìm thấy sản phẩm trùng, tăng số lượng và tính lại tổng giá cho sản phẩm gộp
            $existingCartItem->quantity += $validatedData['quantity'];
            $existingCartItem->total_price = $existingCartItem->quantity * $validatedData['price'];
            $existingCartItem->save();

            // Xóa sản phẩm hiện tại vì đã gộp vào sản phẩm trùng
            $cartItem->delete();

            // Lấy lại giỏ hàng đã cập nhật với thông tin sản phẩm liên quan
            $cartItems = Cart::with('product')->where('user_id', $validatedData['user_id'])->get();

            return response()->json($cartItems, Response::HTTP_OK);
        } else {
            // Nếu không có sản phẩm trùng, cập nhật thông tin cho sản phẩm hiện tại
            $validatedData['total_price'] = $validatedData['quantity'] * $validatedData['price'];
            $cartItem->update($validatedData);

            // Lấy lại giỏ hàng đã cập nhật với thông tin sản phẩm liên quan
            $cartItems = Cart::with('product')->where('user_id', $validatedData['user_id'])->get();

            return response()->json($cartItems, Response::HTTP_OK);
        }
    }
}
