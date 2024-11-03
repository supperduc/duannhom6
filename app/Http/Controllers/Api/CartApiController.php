<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Http\Resources\CartResourceApi;
use App\Models\Cart;
use App\Models\User;
use Illuminate\Http\Request;

class CartApiController extends Controller
{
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
     * Display a listing of cart items with optional user search.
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
            $cartItem->quantity += $validatedData['quantity'];
            $cartItem->total_price = $cartItem->quantity * $cartItem->price;
            $cartItem->save();
        } else {
            $validatedData['total_price'] = $validatedData['quantity'] * $validatedData['price'];
            $cartItem = Cart::create($validatedData);
        }

        return new CartResourceApi($cartItem);
    }

    public function show($id)
    {
        $cartItem = Cart::find($id);

        if (!$cartItem) {
            return response()->json(['message' => 'Item not found'], 404);
        }

        return new CartResourceApi($cartItem);
    }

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
            'quantity' => 'required|integer',
            'price' => 'required|numeric',
        ]);

        $validatedData['total_price'] = $validatedData['quantity'] * $validatedData['price'];

        $cartItem->update($validatedData);

        return new CartResourceApi($cartItem);
    }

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
