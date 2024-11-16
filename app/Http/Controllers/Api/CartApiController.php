<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Http\Resources\CartResourceApi;
use App\Models\Cart;
use Illuminate\Http\Request;
use Symfony\Component\HttpFoundation\Response;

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
            $query->whereHas('user', function ($query) use ($userName) {
                $query->where('name', 'LIKE', '%' . $userName . '%');
            });
        }

        $cartItems = $query->get();
        return CartResourceApi::collection($cartItems);
    }

    /**
     * Thêm sản phẩm vào giỏ hàng, giới hạn số lượng tối đa là 11.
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

        $cartItem = Cart::where('user_id', $validatedData['user_id'])
                        ->where('product_id', $validatedData['product_id'])
                        ->where('variant_id', $validatedData['variant_id'])
                        ->where('color', $validatedData['color'])
                        ->where('size', $validatedData['size'])
                        ->first();

        if ($cartItem) {
            // Cộng dồn số lượng sản phẩm nhưng không vượt quá 11
            $cartItem->quantity += $validatedData['quantity'];
            if ($cartItem->quantity > 11) {
                $cartItem->quantity = 11;
            }
            $cartItem->total_price = $cartItem->quantity * $cartItem->price;
            $cartItem->save();
        } else {
            // Giới hạn số lượng khi thêm mới
            $validatedData['quantity'] = min($validatedData['quantity'], 11);
            $validatedData['total_price'] = $validatedData['quantity'] * $validatedData['price'];
            $cartItem = Cart::create($validatedData);
        }

        return response()->json([
            'success' => true,
            'message' => 'Product added to cart successfully.',
            'data' => $cartItem
        ], 200);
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
     * Cập nhật sản phẩm trong giỏ hàng, giới hạn số lượng tối đa là 11.
     */
    public function update(Request $request, $id)
    {
        $cartItem = Cart::find($id);

        if (!$cartItem) {
            return response()->json(['message' => 'Item not found'], 404);
        }

        $validatedData = $request->validate([
            'user_id' => 'required|integer|exists:users,id',
            'product_id' => 'required|integer|exists:products,id',
            'color' => 'nullable|string',
            'size' => 'nullable|string',
            'quantity' => 'required|integer|min:1',
            'price' => 'required|numeric|min:0',
        ]);

        // Kiểm tra nếu có sản phẩm khác với biến thể trùng nhau
        $existingCartItem = Cart::where('user_id', $validatedData['user_id'])
            ->where('product_id', $validatedData['product_id'])
            ->where('color', $validatedData['color'])
            ->where('size', $validatedData['size'])
            ->where('id', '!=', $id) // Không kiểm tra với chính sản phẩm hiện tại
            ->first();

        if ($existingCartItem) {
            return response()->json([
                'success' => false,
                'message' => 'Không thể sửa biến thể của sản phẩm vì đã tồn tại sản phẩm khác với biến thể này trong giỏ hàng.',
            ], 400);
        }

        // Giới hạn số lượng tối đa khi cập nhật
        $validatedData['quantity'] = min($validatedData['quantity'], 11);
        $validatedData['total_price'] = $validatedData['quantity'] * $validatedData['price'];
        $cartItem->update($validatedData);

        return response()->json([
            'success' => true,
            'message' => 'Cập nhật sản phẩm thành công.',
            'data' => new CartResourceApi($cartItem),
        ]);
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
