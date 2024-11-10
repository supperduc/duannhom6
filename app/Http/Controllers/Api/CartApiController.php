<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Http\Resources\CartResourceApi;
use App\Models\Cart;
use Illuminate\Http\Request;

class CartApiController extends Controller
{
    /**
     * Lấy giỏ hàng của người dùng dựa trên user_id.
     */
    public function getCartByUserId($userId)
    {
        $cartItems = Cart::where('user_id', $userId)->get();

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

        if ($request->has('user_name')) {
            $userName = $request->input('user_name');
            $query->whereHas('user', function($query) use ($userName) {
                $query->where('name', 'LIKE', '%' . $userName . '%');
            });
        }

        $cartItems = $query->get();
        return CartResourceApi::collection($cartItems);
    }

    /**
     * Thêm sản phẩm vào giỏ hàng, kiểm tra biến thể giống nhau thì tăng số lượng, khác nhau thì thêm sản phẩm mới.
     */
    public function store(Request $request)
    {
        $validatedData = $request->validate([
            'user_id' => 'required|integer|exists:users,id',
            'product_id' => 'required|integer|exists:products,id',
            'variant_id' => 'nullable|integer',
            'color' => 'nullable|string',
            'size' => 'nullable|string',
            'quantity' => 'required|integer|min:1',
            'price' => 'required|numeric|min:0',
        ]);

        // Tìm kiếm sản phẩm trong giỏ hàng với các thuộc tính giống hệt nhau
        $cartItem = Cart::where('user_id', $validatedData['user_id'])
                        ->where('product_id', $validatedData['product_id'])
                        ->where('variant_id', $validatedData['variant_id'])
                        ->where('color', $validatedData['color'])
                        ->where('size', $validatedData['size'])
                        ->first();

        if ($cartItem) {
            // Nếu sản phẩm có các thuộc tính giống nhau, tăng số lượng
            $cartItem->quantity += $validatedData['quantity'];
            $cartItem->total_price = $cartItem->quantity * $cartItem->price;
            $cartItem->save();
        } else {
            // Nếu biến thể khác nhau, tạo sản phẩm mới trong giỏ hàng
            $validatedData['total_price'] = $validatedData['quantity'] * $validatedData['price'];
            $cartItem = Cart::create($validatedData);
        }

        return (new CartResourceApi($cartItem))->additional(['message' => 'Product added to cart successfully.']);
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
            'variant_id' => 'nullable|integer',
            'color' => 'nullable|string',
            'size' => 'nullable|string',
            'quantity' => 'required|integer|min:1',
            'price' => 'required|numeric|min:0',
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
