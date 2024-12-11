<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Product;
use Illuminate\Http\Request;
use App\Models\FavouriteProduct;

class FavouriteProductController extends Controller
{
    // Thêm sản phẩm vào danh sách yêu thích
    public function store(Request $request)
    {
        $request->validate([
            'user_id' => 'required|exists:users,id', // Xác định user_id từ request
            'product_id' => 'required|exists:products,id',
        ]);

        // Kiểm tra trạng thái của sản phẩm
        $product = Product::find($request->product_id);
        if ($product->status === 'deactive') {
            return response()->json([
                'error' => 'This product is currently deactivated',
            ], 400);
        }

        // Kiểm tra nếu sản phẩm đã có trong danh sách yêu thích
        $existingFavourite = FavouriteProduct::where('user_id', $request->user_id)
            ->where('product_id', $request->product_id)
            ->first();

        if ($existingFavourite) {
            return response()->json([
                'error' => 'This product is already in your favourites',
            ], 400);
        }

        // Nếu không có, tiến hành thêm vào yêu thích
        $favourite = FavouriteProduct::create([
            'user_id' => $request->user_id,
            'product_id' => $request->product_id,
        ]);

        return response()->json([
            'message' => 'Product added to favourites successfully',
            'data' => $favourite,
        ], 201);
    }



    // Lấy danh sách sản phẩm yêu thích của một người dùng
    public function index(Request $request)
    {
        $request->validate([
            'user_id' => 'required|exists:users,id',
        ]);

        $favourites = FavouriteProduct::where('user_id', $request->user_id)
            ->with('product') // Assumes a `product` relationship exists in FavouriteProduct model
            ->get();

        // Thêm thông báo cho sản phẩm dừng hoạt động
        foreach ($favourites as $favourite) {
            if ($favourite->product && $favourite->product->status === 'deactive') {
                $favourite->product->message = 'This product is currently deactivated';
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
            'product_id' => 'required|exists:products,id',
        ]);

        $favourite = FavouriteProduct::where('user_id', $request->user_id)
            ->where('product_id', $request->product_id)
            ->first();

        if (!$favourite) {
            return response()->json(['error' => 'Favourite product not found'], 404);
        }

        $favourite->delete();

        return response()->json(['message' => 'Product removed from favourites'], 200);
    }
}
