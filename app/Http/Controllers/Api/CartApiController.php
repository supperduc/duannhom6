<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Http\Resources\CartResourceApi;
use App\Http\Resources\CategorytResourceApi;
use App\Models\Cart;
use Illuminate\Http\Request;


class CartApiController extends Controller
{
    /**
     * Display a listing of cart items.
     */
    public function index()
    {
        $cartItems = Cart::all();
        return  new CategorytResourceApi($cartItems);

    }

    /**
     * Store a newly created item in the cart.
     */
    public function store(Request $request)
    {
        $validatedData = $request->validate([
            'user_id' => 'required|integer',
            'product_id' => 'required|integer',
            'variant_id' => 'nullable|integer',
            'quantity' => 'required|integer',
            'price' => 'required|numeric',
        ]);

        // Tính tổng tiền dựa trên số lượng và giá
        $validatedData['total_price'] = $validatedData['quantity'] * $validatedData['price'];

        // Tạo sản phẩm mới trong giỏ hàng
        $cartItem = Cart::create($validatedData);
        return new CartResourceApi($cartItem);
    }

    /**
     * Display the specified cart item.
     */
    public function show($id)
    {
        $cartItem = Cart::find($id);

        if (!$cartItem) {
            return response()->json(['message' => 'Item not found']);
        }

        return new CartResourceApi($cartItem);
    }

    /**
     * Update the specified cart item.
     */
    public function update(Request $request, $id)
    {
        $cartItem = Cart::find($id);

        if (!$cartItem) {
            return response()->json(['message' => 'Item not found']);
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

    /**
     * Remove the specified item from the cart.
     */
    public function destroy($id)
    {
        $cartItem = Cart::find($id);

        if (!$cartItem) {
            return response()->json(['message' => 'Item not found']);
        }

        $cartItem->delete();

    }
}
