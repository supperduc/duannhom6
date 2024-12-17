<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Brand;
use App\Models\Product;
use Illuminate\Support\Facades\Storage;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;

class BrandController extends Controller
{
    // Lấy danh sách thương hiệu
    public function index(Request $request)
    {
        $query = Brand::query();

        // Lọc theo trường `name` với giá trị từ `key`
        if ($request->has('key')) {
            $key = $request->input('key');
            $query->where('name', 'LIKE', '%' . $key . '%');
        }

        $brands = $query->get();
        return response()->json($brands, 200);
    }
    // Thêm mới thương hiệu
    public function store(Request $request)
    {
        $imagePath = null;

        if ($request->hasFile('image')) {
            // Lưu ảnh vào storage, trả về đường dẫn
            $newvariant = "Bran" . '_' . time() . '.' . $request['image']->getClientOriginalExtension();
            $imagePath = $request->file('image')->storeAs('brands', $newvariant, 'public');
        }

        $brand = Brand::create([
            'name' => $request->name,
            'image' => $imagePath, // Lưu đường dẫn vào database
        ]);

        return response()->json($brand, 201);
    }

    // Lấy chi tiết một thương hiệu
    public function show($id)
    {
        $brand = Brand::find($id);

        if (!$brand) {
            return response()->json(['message' => 'Thương hiệu không tồn tại'], 404);
        }

        return response()->json($brand, 200);
    }

    // Cập nhật thương hiệu
    public function update(Request $request, $id)
    {
        $brand = Brand::find($id);

        $hasProducts = Product::where('brand_id', $id)->exists();
        if ($hasProducts) {
            return response()->json(['message' => 'Không thể sửa thương hiệu vì có sản phẩm liên kết'], 400);
        }

        if (!$brand) {
            return response()->json(['message' => 'Thương hiệu không tồn tại'], 404);
        }
        // Kiểm tra nếu có file ảnh mới trong request
        if ($request->hasFile('image')) {
            // Xóa ảnh cũ nếu có
            if ($brand->image && Storage::disk('public')->exists($brand->image)) {
                Storage::disk('public')->delete($brand->image);
            }

            // Lưu ảnh mới vào storage
            $newvariant = "Bran" . '_' . time() . '.' . $request['image']->getClientOriginalExtension();
            $imagePath = $request->file('image')->storeAs('brands', $newvariant, 'public');
            $brand->image = $imagePath;
        }

        // Cập nhật các trường khác
        $brand->name = $request->name ?? $brand->name;
        $brand->save();

        return response()->json($brand, 200);
    }

    // Xóa thương hiệu
    public function destroy($id)
{
    $brand = Brand::find($id);

    if (!$brand) {
        return response()->json(['message' => 'Thương hiệu không tồn tại'], 404);
    }

    // Kiểm tra nếu thương hiệu có sản phẩm liên kết
    $hasProducts = Product::where('brand_id', $id)->exists();
    if ($hasProducts) {
        return response()->json(['message' => 'Không thể xóa thương hiệu vì có sản phẩm liên kết'], 409);
    }

    $brand->delete();

    return response()->json(['message' => 'Xóa thương hiệu thành công'], 200);
}

}
