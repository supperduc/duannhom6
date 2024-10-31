<?php

namespace App\Http\Controllers;

use App\Models\Carts;
use App\Models\Product;
use Illuminate\Http\Request;
class CartsController extends Controller
{
    public function addToCart(Request $request)
    {
        // Ensure the Product model is available
        $product = Product::findOrFail($request->product_id);

        // Check if the product already exists in the user's cart
        $cartItem = Carts::where('user_id', auth()->id())
            ->where('product_id', $product->id)
            ->first();

        if ($cartItem) {
            // If it exists, update the quantity and total price
            $cartItem->quantity += $request->quantity;
            $cartItem->total_price = $cartItem->quantity * $cartItem->price;
            $cartItem->save();
        } else {
            // If it doesn't exist, create a new cart item
            Carts::create([
                'user_id' => auth()->id(),
                'product_id' => $product->id,
                'variant_id' => $request->variant_id,
                'quantity' => $request->quantity,
                'price' => $product->price,
                'total_price' => $request->quantity * $product->price,
            ]);
        }

        return response()->json(['message' => 'Sản phẩm đã được thêm vào giỏ hàng.']);
    }

    // Update product quantity in the cart
    public function updateCart(Request $request, $id)
    {
        $cartItem = Carts::findOrFail($id);

        if ($cartItem->user_id != auth()->id()) {
            return response()->json(['message' => 'Không có quyền.'], 403);
        }

        $cartItem->quantity = $request->quantity;
        $cartItem->total_price = $cartItem->quantity * $cartItem->price;
        $cartItem->save();

        return response()->json(['message' => 'Cập nhật giỏ hàng thành công.']);
    }

    // Remove a product from the cart
    public function removeFromCart($id)
    {
        $cartItem = Carts::findOrFail($id);

        if ($cartItem->user_id != auth()->id()) {
            return response()->json(['message' => 'Không có quyền.'], 403);
        }

        $cartItem->delete();

        return response()->json(['message' => 'Sản phẩm đã được xóa khỏi giỏ hàng.']);
    }

    // Get the list of products in the cart
    public function getCart()
    {
        $cartItems = Carts::where('user_id', auth()->id())->get();

        return response()->json($cartItems);
    }

    // Show the user's cart
    public function showCart()
    {
        $cartItems = Carts::with(['product', 'variant'])
            ->where('user_id', auth()->id())
            ->get();

    return view('admins.cart.index', compact('cartItems'));
    }
}
