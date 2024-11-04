<?php

namespace App\Http\Controllers;

use App\Models\Cart;
use Illuminate\Http\Request;
use Symfony\Component\HttpFoundation\Response;

class CartController extends Controller
{
    public function getUserCart($user_id)
    {
        $cartItems = Cart::where('user_id', $user_id)->get(); // Giả sử bạn có model là Cart
        if ($cartItems->isEmpty()) {
            return response()->json([
                'status' => 'error',
                'message' => 'Không có sản phẩm nào trong giỏ hàng cho user_id này'
            ], 404);
        }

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
            'variant_id' => 'nullable|integer',
            'quantity' => 'required|integer',
            'price' => 'required|numeric',
        ]);

        // Kiểm tra xem sản phẩm đã tồn tại trong giỏ hàng của người dùng chưa
        $cartItem = Cart::where('user_id', $validatedData['user_id'])
            ->where('product_id', $validatedData['product_id'])
            ->where('variant_id', $validatedData['variant_id'])
            ->first();

        if ($cartItem) {
            // Nếu đã có, tăng số lượng và tính lại tổng giá
            $cartItem->quantity += $validatedData['quantity'];
            $cartItem->total_price = $cartItem->quantity * $cartItem->price;
            $cartItem->save();
        } else {
            // Nếu chưa có, tính tổng giá và tạo bản ghi mới
            $validatedData['total_price'] = $validatedData['quantity'] * $validatedData['price'];
            $cartItem = Cart::create($validatedData);
        }

        $cartItems = Cart::where('user_id', $validatedData['user_id'])->get();

        return response()->json($cartItems, 200);
    }

    /**
     * Cập nhật sản phẩm trong giỏ hàng.
     */
    public function update(Request $request, $id)
    {
        $cartItem = Cart::findOrFail($id);

        $validatedData = $request->validate([
            'user_id' => 'required|integer',
            'product_id' => 'required|integer',
            'variant_id' => 'nullable|integer',
            'quantity' => 'required|integer',
            'price' => 'required|numeric',
        ]);

        $validatedData['total_price'] = $validatedData['quantity'] * $validatedData['price'];

        $cartItem->update($validatedData);

        $cartItems = Cart::where('user_id', $validatedData['user_id'])->get();

        return response()->json($cartItems, 200);
    }

    /**
     * Xóa sản phẩm khỏi giỏ hàng.
     */
    public function delete($id)
    {
        $id = Cart::query()->find($id);
        if ($id) {
            $id->delete();
            return response()->json([
                'status' => 'success',
                'message' => 'Xóa thành công !!!'
            ], Response::HTTP_OK);
        }

        return response()->json([
            'status' => false,
            'message' => 'Không tìm thấy bản ghi tương ứng'
        ], Response::HTTP_NOT_FOUND);
    }

    public function deleteUserCart($user_id)
    {
        $cartItems = Cart::where('user_id', $user_id)->delete(); // Giả sử bạn có model là Cart

        return response()->json("Success", 200);
    }
}