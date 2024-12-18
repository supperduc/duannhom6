<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use Illuminate\Support\Facades\Storage;
use App\Models\VariantProduct;
use App\Models\OrderItem;
use App\Models\Cart;

use Illuminate\Http\Request;

class VariantProductController extends Controller
{
    // Lấy danh sách tất cả biến thể
    public function index(Request $request)
    {
        $query = VariantProduct::query();

        // Kiểm tra xem có truyền tham số `key` hay không
        if ($request->has('key')) {
            $key = $request->input('key');
            $query->where(function ($q) use ($key) {
                $q->where('sale_price', 'LIKE', '%' . $key . '%')

                    ->orWhere('stock', 'LIKE', '%' . $key . '%')
                    ->orWhere('color', 'LIKE', '%' . $key . '%')
                    ->orWhere('size', 'LIKE', '%' . $key . '%')
                    ->orWhere('product_id', 'LIKE', '%' . $key . '%');
            });
        }

        // Lấy dữ liệu sau khi áp dụng filter
        $variants = $query->get();

        // Trả về kết quả JSON
        return response()->json([
            'message' => 'Danh sách biến thể sau khi tìm kiếm',
            'data' => $variants
        ], 200);
    }


    // Thêm biến thể mới
    public function store(Request $request)
    {
        $request->validate([

            'sale_price' => 'required|numeric',
            'stock' => 'required|integer',
            'color' => 'required|string',
            'size' => 'required|string',
            'product_id' => 'required|exists:products,id',
        ]);

        // Kiểm tra nếu đã tồn tại biến thể với cùng color và size trong product_id
        $existingVariant = VariantProduct::where('product_id', $request->product_id)
            ->where('color', $request->color)
            ->where('size', $request->size)
            ->first();

        if ($existingVariant) {
            return response()->json([
                'message' => 'Biến thể với màu sắc và kích thước này đã tồn tại cho sản phẩm!',
            ], 400);
        }

        $imagePath = null;

        // Kiểm tra nếu có file ảnh
        if ($request->hasFile('image')) {
            // Đổi tên ảnh dựa vào name và user_code
            $newVariant = "VAR" . '_' . time() . '.' . $request->file('image')->getClientOriginalExtension();
            // Lưu ảnh vào thư mục 'variants' trên disk 'public'
            $imagePath = $request->file('image')->storeAs('variants', $newVariant, 'public');
        }

        // Tạo biến thể mới
        $variant = VariantProduct::create([
            'image' => $imagePath,
            'sale_price' => $request->sale_price,
            'stock' => $request->stock,
            'color' => $request->color,
            'size' => $request->size,
            'product_id' => $request->product_id,
        ]);

        return response()->json($variant, 201); // Trả về dữ liệu biến thể mới cùng thông báo thành công
    }



    public function findByProductId($id)
    {
        // Tìm tất cả các bản ghi có product_id tương ứng
        $variants = VariantProduct::where('product_id', $id)->get();

        // Kiểm tra nếu không tìm thấy bản ghi nào
        if ($variants->isEmpty()) {
            return response()->json(['message' => 'No variants found for this product ID.'], 404);
        }

        // Trả về kết quả dưới dạng JSON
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
        // // Kiểm tra nếu biến thể có trong bảng carts hoặc order_items
        // $inCart = Cart::where([
        //     ['product_id', $variant->product_id],
        //     ['color', $variant->color],
        //     ['size', $variant->size]
        // ])->exists();

        // $inOrderItems = OrderItem::where([
        //     ['product_id', $variant->product_id],
        //     ['color', $variant->color],
        //     ['size', $variant->size]
        // ])->exists();

        // if ($inCart || $inOrderItems) {
        //     // Trả về thông báo lỗi nếu biến thể có trong carts hoặc order_items
        //     return response()->json([
        //         'message' => 'Không thể sửa biến thể vì nó đang được sử dụng trong giỏ hàng hoặc đơn hàng.'
        //     ], 400); // 400 Bad Request
        // }


        // Kiểm tra nếu có file ảnh mới
        if ($request->hasFile('image')) {
            // Xóa ảnh cũ nếu có trong storage
            if ($variant->image && Storage::disk('public')->exists($variant->image)) {
                Storage::disk('public')->delete($variant->image);
            }

            $newvariant = "VAR" . '_' . time() . '.' . $request['image']->getClientOriginalExtension();
            // Lưu ảnh vào thư mục 'variants' trên disk 'public'

            $imagePath = $request->file('image')->storeAs('variants', $newvariant, 'public');
            $variant->image = $imagePath; // Cập nhật đường dẫn ảnh mới
        }

        // Cập nhật các trường khác từ request
        $variant->sale_price = $request->sale_price;
        $variant->stock = $request->stock;
        $variant->color = $request->color;
        $variant->size = $request->size;
        $variant->product_id = $request->product_id;

        $variant->save(); // Lưu lại biến thể đã cập nhật

        return response()->json([
            'message' => 'Cập nhật biến thể thành công!',
            'data' => $variant
        ], 201);
    }

    // Xóa biến thể theo ID
    public function destroy($id)
    {
        // Tìm biến thể theo ID
        $variant = VariantProduct::findOrFail($id);

        // Kiểm tra nếu biến thể có trong bảng carts hoặc order_items
        $inCart = Cart::where([
            ['product_id', $variant->product_id],
            ['color', $variant->color],
            ['size', $variant->size]
        ])->exists();

        $inOrderItems = OrderItem::where([
            ['product_id', $variant->product_id],
            ['color', $variant->color],
            ['size', $variant->size]
        ])->exists();

        if ($inCart || $inOrderItems) {
            // Trả về thông báo lỗi nếu biến thể có trong carts hoặc order_items
            return response()->json([
                'message' => 'Không thể xóa biến thể vì nó đang được sử dụng trong giỏ hàng hoặc đơn hàng.'
            ], 400); // 400 Bad Request
        }

        // Thực hiện xóa nếu không có ràng buộc
        $variant->delete();

        // Trả về thông báo thành công
        return response()->json([
            'message' => 'Xóa thành công'
        ], 200);
    }
    public function getUniqueColorsAndSizes()
    {
        // Lấy danh sách các `color` không trùng lặp
        $colors = VariantProduct::select('color')->distinct()->pluck('color');

        // Lấy danh sách các `size` không trùng lặp
        $sizes = VariantProduct::select('size')->distinct()->pluck('size');

        return response()->json([
            'colors' => $colors,
            'sizes' => $sizes,
        ], 200);
    }
}
