<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Brand;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;

class BrandController extends Controller
{
    // Lấy danh sách thương hiệu
    public function index()
    {
        $brands = Brand::all();
        return response()->json($brands, 200);
    }

    // Thêm mới thương hiệu
    public function store(Request $request)
    {
        $validator = Validator::make($request->all(), [
            'name' => 'required|string|max:255',
            'image' => 'required|url',
        ]);

        if ($validator->fails()) {
            return response()->json($validator->errors(), 400);
        }

        $brand = Brand::create([
            'name' => $request->name,
            'image' => $request->image,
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

        if (!$brand) {
            return response()->json(['message' => 'Thương hiệu không tồn tại'], 404);
        }

        $validator = Validator::make($request->all(), [
            'name' => 'sometimes|required|string|max:255',
            'image' => 'sometimes|required|url',
        ]);

        if ($validator->fails()) {
            return response()->json($validator->errors(), 400);
        }

        $brand->update($request->only(['name', 'image']));

        return response()->json($brand, 200);
    }

    // Xóa thương hiệu
    public function destroy($id)
    {
        $brand = Brand::find($id);

        if (!$brand) {
            return response()->json(['message' => 'Thương hiệu không tồn tại'], 404);
        }

        $brand->delete();

        return response()->json(['message' => 'Xóa thương hiệu thành công'], 200);
    }
}
