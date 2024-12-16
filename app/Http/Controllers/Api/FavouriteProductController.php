<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Product;
use App\Models\VariantProduct;
use Illuminate\Http\Request;
use App\Models\FavouriteProduct;

class FavouriteProductController extends Controller
{
    // Thêm sản phẩm vào danh sách yêu thích
    public function store(Request $request)
    {
        $request->validate([
            'user_id' => 'required|exists:users,id',
            'variant_products_id' => 'required|exists:variant_products,id',
        ]);

        // Lấy thông tin từ bảng variant_products
        $variantProduct = VariantProduct::find($request->variant_products_id);

        // Kiểm tra trạng thái của sản phẩm
        $product = $variantProduct->product;
        if ($product->is_active === false) {
            return response()->json([
                'error' => 'Sản phẩm này dừng hoạt động',
            ], 400);
        }

        // Kiểm tra nếu sản phẩm và biến thể đã có trong danh sách yêu thích
        $existingFavourite = FavouriteProduct::where('user_id', $request->user_id)
            ->where('product_id', $variantProduct->product_id)
            ->where('variant_products_id', $request->variant_products_id)
            ->first();

        if ($existingFavourite) {
            return response()->json([
                'error' => 'Sản phẩm với biến thể đã có trong danh sách yêu thích của bạn',
            ], 400);
        }

        // Thêm sản phẩm vào danh sách yêu thích
        $favourite = FavouriteProduct::create([
            'user_id' => $request->user_id,
            'product_id' => $variantProduct->product_id,
            'variant_products_id' => $request->variant_products_id,
        ]);

        $favourites = FavouriteProduct::where('user_id', $request->user_id)
            ->with(['product', 'variantProduct']) // Load cả product và variantProduct
            ->get();

        return response()->json($favourites, 201);
    }



    // Lấy danh sách sản phẩm yêu thích của một người dùng
    public function index(Request $request)
    {
        $request->validate([
            'user_id' => 'required|exists:users,id',
        ]);

        $favourites = FavouriteProduct::where('user_id', $request->user_id)
            ->with(['product', 'variantProduct']) // Load cả product và variantProduct
            ->get();

        // Thêm thông báo cho sản phẩm dừng hoạt động
        foreach ($favourites as $favourite) {
            if ($favourite->product && $favourite->product->is_active === false) {
                $favourite->product->message = 'Sản phẩm này dừng hoạt động';
            }
        }

        return response()->json([
            'data' => $favourites,
        ], 200);
    }


    // Xóa sản phẩm khỏi danh sách yêu thích
    public function destroy(Request $request)
    {
        $request->validate([
            'user_id' => 'required|exists:users,id',
            'variant_products_id' => 'required|exists:variant_products,id',
        ]);

        $favourite = FavouriteProduct::where('user_id', $request->user_id)
            ->where('variant_products_id', $request->variant_products_id)
            ->first();

        if (!$favourite) {
            return response()->json(['error' => 'Không tìm thấy sản phẩm yêu thích'], 404);
        }

        $favourite->delete();

        return response()->json(['message' => 'Sản phẩm đã bị xóa khỏi mục yêu thích'], 200);
    }
}
