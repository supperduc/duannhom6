<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use Illuminate\Support\Facades\Storage;
use App\Models\VariantProduct;
use Illuminate\Http\Request;

class VariantProductController extends Controller
{
    // Lấy danh sách tất cả biến thể
    public function index()
    {
        $variants = VariantProduct::all(); // Lấy tất cả biến thể

        for ($i = 0; $i < count($variants); $i++) {
            $variants[$i]['sizes'] = unserialize($variants[$i]['sizes']);
        }

        return response()->json($variants); // Trả về dữ liệu dưới dạng JSON
    }
    // Thêm biến thể mới
    public function store(Request $request)
    {
       

        $imagePath = null;

        // Kiểm tra nếu có file ảnh
        if ($request->hasFile('image')) {
            // Đổi tên ảnh dựa vào name và user_code
            $newvariant ="VAR" . '_' . time() . '.' . $request['image']->getClientOriginalExtension();
            // Lưu ảnh vào thư mục 'variants' trên disk 'public'
           
            $imagePath = $request->file('image')->storeAs('variants',$newvariant, 'public');
        }

        $variant = VariantProduct::create([
            'image' => $imagePath,
            'sale_price' => $request->sale_price,
            'stock' => $request->stock,
            'color' => $request->color,
            'sizes' => $request->sizes,
            'product_id' => $request->product_id,

        ]

        ); // Tạo biến thể mới với các dữ liệu đã xử lý

        return response()->json($variant, 201); // Trả về dữ liệu biến thể mới cùng thông báo thành công
    }


    public function findByProductId($id)
    {
        $variants = VariantProduct::where('product_id', $id)->get();
        return response()->json($variants);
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
    
        $variant = VariantProduct::findOrFail($id);
    
        // Kiểm tra nếu có file ảnh mới
        if ($request->hasFile('image')) {
            // Xóa ảnh cũ nếu có trong storage
            if ($variant->image && Storage::disk('public')->exists($variant->image)) {
                Storage::disk('public')->delete($variant->image);
            }

            $newvariant ="VAR" . '_' . time() . '.' . $request['image']->getClientOriginalExtension();
            // Lưu ảnh vào thư mục 'variants' trên disk 'public'
           
            $imagePath = $request->file('image')->storeAs('variants',$newvariant, 'public');
            $variant->image = $imagePath; // Cập nhật đường dẫn ảnh mới
        }

        // Cập nhật các trường khác từ request
        $variant->sale_price = $request->sale_price;
        $variant->stock = $request->stock;
        $variant->color = $request->color;
        $variant->sizes = $request->sizes;
        $variant->product_id = $request->product_id;

        $variant->save(); // Lưu lại biến thể đã cập nhật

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
        return response()->json("xóa thành công", 200); // Trả về mã trạng thái 204 No Content cùng thông báo thành công
    }
}
