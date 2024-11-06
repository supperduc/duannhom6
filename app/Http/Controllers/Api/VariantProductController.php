<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\VariantProduct;
use Illuminate\Http\Request;

class VariantProductController extends Controller
{
    // Lấy danh sách tất cả biến thể
    public function index()
    {
        $variants = VariantProduct::all(); // Lấy tất cả biến thể
        return response()->json($variants); // Trả về dữ liệu dưới dạng JSON
    }

    // Thêm biến thể mới
    public function store(Request $request)
    {
        $request->validate([
            'image' => 'nullable|image|max:2048',
            'sale_price' => 'required|numeric',
            'quantity' => 'required|integer',
            'stock' => 'required|integer',
            'color' => 'required|in:red,blue,green,yellow', // Enum values
            'sizes' => 'required|string',
            'product_id' => 'required|exists:products,id', // Kiểm tra tồn tại trong bảng products
        ]);

        $variant = VariantProduct::create($request->all()); // Tạo biến thể mới
        return response()->json([
            'message' => 'Thêm biến thể thành công!',
            'data' => $variant
        ], 201); // Trả về dữ liệu biến thể mới cùng thông báo thành công
    }

    public function findByProductId($id)
    {
        $variants = VariantProduct::where('product_id', $id)->get();

        if ($variants->isEmpty()) {
            return response()->json([
                'message' => 'Không tìm thấy biến thể nào cho sản phẩm với product_id này.'
            ], 404);
        }

        return response()->json([
            'message' => 'Tìm kiếm thành công!',
            'data' => $variants
        ]);
    }

    // Lấy thông tin biến thể theo ID
    public function show($id)
    {
        $variant = VariantProduct::findOrFail($id);
        return response()->json($variant);
    }

    // Cập nhật thông tin biến thể
    public function update(Request $request, $id)
    {
        $request->validate([
            'image' => 'nullable|image|max:2048',
            'sale_price' => 'required|numeric',
            'quantity' => 'required|integer',
            'stock' => 'required|integer',
            'color' => 'required|string', // Enum values
            'sizes' => 'required|string',
            'product_id' => 'required|exists:products,id', // Kiểm tra tồn tại trong bảng products
        ]);

        $variant = VariantProduct::findOrFail($id);
        $variant->update($request->all()); // Cập nhật biến thể
        return response()->json([
            'message' => 'Cập nhật biến thể thành công!',
            'data' => $variant
        ]);
    }

    // Xóa biến thể theo ID
    public function destroy($id)
    {
        $variant = VariantProduct::findOrFail($id);
        $variant->delete(); // Xóa biến thể
        return response()->json([
            'message' => 'Xóa biến thể thành công!'
        ], 204); // Trả về mã trạng thái 204 No Content cùng thông báo thành công
    }
    public function findByProductId($product_id)
{
    $variants = VariantProduct::where('product_id', $product_id)->get();

    if ($variants->isEmpty()) {
        return response()->json([
            'message' => 'Không tìm thấy biến thể nào cho sản phẩm với product_id này.'
        ], 404);
    }

    return response()->json([
        'message' => 'Tìm kiếm thành công!',
        'data' => $variants
    ]);
}
}
