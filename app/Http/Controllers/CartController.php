<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Cart;
use App\Models\Product; 
use Illuminate\Http\Request;
use Symfony\Component\HttpFoundation\Response;

class CartController extends Controller
{
    /**
     * Lấy giỏ hàng của người dùng.
     */
    public function getUserCart($user_id)
    {
        // Lấy giỏ hàng của người dùng với thông tin sản phẩm liên quan
        $cartItems = Cart::with('product')->where('user_id', $user_id)->get();

        return response()->json($cartItems, 200);
    }

    /**
     * Thêm sản phẩm vào giỏ hàng.
     */
    public function add(Request $request)
    {
        // Kiểm tra dữ liệu đầu vào
        $validatedData = $request->validate([
            'user_id' => 'required|integer',
            'product_id' => 'required|integer',
            'color' => 'nullable|string',
            'size' => 'nullable|string',
            'quantity' => 'required|integer',
            'price' => 'required|numeric',
        ]);

        // Kiểm tra xem sản phẩm với color và size đã tồn tại trong giỏ hàng của người dùng chưa
        $cartItem = Cart::where('user_id', $validatedData['user_id'])
            ->where('product_id', $validatedData['product_id'])
            ->where('color', $validatedData['color'])
            ->where('size', $validatedData['size'])
            ->first();

        if ($cartItem) {
            // Nếu sản phẩm đã tồn tại, tăng số lượng và tính lại tổng giá
            $cartItem->quantity += $validatedData['quantity'];
            $cartItem->total_price = $cartItem->quantity * $cartItem->price;
            $cartItem->save();
        } else {
            // Nếu sản phẩm chưa tồn tại, tạo mới bản ghi
            $validatedData['total_price'] = $validatedData['quantity'] * $validatedData['price'];
            $cartItem = Cart::create($validatedData);
        }

        // Lấy tất cả các sản phẩm trong giỏ hàng với thông tin sản phẩm liên quan
        $cartItems = Cart::with('product')->where('user_id', $validatedData['user_id'])->get();

        return response()->json($cartItems, 200);
    }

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

        // Tính lại tổng giá
        $validatedData['total_price'] = $validatedData['quantity'] * $validatedData['price'];

        // Cập nhật thông tin sản phẩm trong giỏ hàng
        $cartItem->update($validatedData);

        // Lấy lại giỏ hàng đã cập nhật với thông tin sản phẩm liên quan
        $cartItems = Cart::with('product')->where('user_id', $validatedData['user_id'])->get();

        return response()->json($cartItems, 200);
    }

    /**
     * Xóa sản phẩm khỏi giỏ hàng.
     */
    public function delete($id)
    {
        // Tìm kiếm sản phẩm trong giỏ hàng
        $cartItem = Cart::find($id);
        if ($cartItem) {
            // Xóa sản phẩm khỏi giỏ hàng
            $cartItem->delete();

            // Lấy lại giỏ hàng đã cập nhật với thông tin sản phẩm liên quan
            $cartItems = Cart::with('product')->where('user_id', $cartItem->user_id)->get();

            return response()->json($cartItems, Response::HTTP_OK);
        }

        return response()->json([
            'status' => false,
            'message' => 'Không tìm thấy bản ghi tương ứng'
        ], Response::HTTP_NOT_FOUND);
    }

    /**
     * Xóa tất cả sản phẩm trong giỏ hàng của người dùng.
     */
    public function deleteUserCart($user_id)
    {
        // Xóa tất cả sản phẩm trong giỏ hàng của người dùng
        Cart::where('user_id', $user_id)->delete();

        // Lấy lại giỏ hàng đã cập nhật (sẽ trống nếu không có sản phẩm)
        $cartItems = Cart::with('product')->where('user_id', $user_id)->get();

        return response()->json($cartItems, 200);
    }
}
