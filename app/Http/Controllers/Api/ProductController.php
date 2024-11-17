<?php

namespace App\Http\Controllers\Api;

use App\Models\Category;
use App\Http\Controllers\Controller;
use App\Models\Product;
use App\Models\Variant;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Storage;

class ProductController extends Controller
{

    public function listProduct(Request $request)
    {
        $query = Product::with('variants', 'category', 'brand');

        $hasFilters = false;

        $filters = [
            'status' => '=',
            'category_id' => '=',
            'brand_id' => '=',
        ];

        if ($request->has('key') && !empty($request->key)) {
            $hasFilters = true;
            $key = $request->key;
            $query->where(function ($q) use ($key) {
                $q->where('name', 'LIKE', '%' . $key . '%')
                    ->orWhere('product_code', 'LIKE', '%' . $key . '%')
                    ->orWhere('description', 'LIKE', '%' . $key . '%')
                    ->orWhere('price', 'LIKE', '%' . $key . '%');
            });
        }

        foreach ($filters as $key => $operator) {
            if ($request->has($key) && !empty($request->$key)) {
                $hasFilters = true;
                if ($operator === 'LIKE') {
                    $query->where($key, $operator, '%' . $request->$key . '%');
                } else {
                    $query->where($key, $request->$key);
                }
            }
        }

        if ($request->has('price_min') && $request->has('price_max')) {
            $query->whereBetween('price', [$request->price_min, $request->price_max]);
        }

        if (!$hasFilters) {
            $listProduct = $query->get();
        } else {
            if ($request->has('page') && $request->page > 0) {
                $listProduct = $query->paginate(12);
            } else {
                $listProduct = $query->get();
            }
        }

        return response()->json($listProduct, 200);
    }

    protected function generateRandomProductCode()
    {
        $characters = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';
        $charactersLength = strlen($characters);
        $randomString = 'PRO-';
        for ($i = 0; $i < 3; $i++) {
            $randomString .= $characters[rand(0, $charactersLength - 1)];
        }
        return $randomString;
    }
    //random_product-code
    public function addProduct(Request $request)
    {
        // Khởi tạo mảng $paths để lưu trữ đường dẫn các ảnh
        $paths = [];

        if ($request->hasFile('image')) {
            foreach ($request->file('image') as $file) {
                if ($file->isValid()) {
                    $newname = 'PRO_' . time() . '_' . uniqid() . '.' . $file->getClientOriginalExtension();
                    $path = $file->storeAs('imgs', $newname, 'public');
                    $paths[] = $path; // Lưu đường dẫn vào mảng
                }
            }
        }

        // Kiểm tra nếu không có ảnh nào được tải lên
        if (empty($paths)) {
            return response()->json(['error' => 'No images uploaded'], 400);
        }

        // Tạo mã sản phẩm ngẫu nhiên
        $productCode = $this->generateRandomProductCode();

        // Tạo mảng dữ liệu sản phẩm
        $data = [
            'name' => $request->name,
            'product_code' => $productCode,
            'image' => $paths,
            'price' => $request->price,
            'is_hot' => $request->is_hot,
            'status' => $request->status,
            'description' => $request->description,
            'short_description' => $request->short_description,
            'category_id' => $request->category_id,
            'brand_id' => $request->brand_id
        ];
        //add-data-product
        $product = Product::create($data);
        return response()->json($product->load('variants', 'category', 'brand'), 200);
    }

    //update-product
    // Nếu ảnh cũ trùng lặp thì giữ nguyên.

    // Chỉ sửa các ảnh cần sửa và giữ nguyên các ảnh khác.

    public function updateProduct($id, Request $request)
    {
        $product = Product::find($id);
        // Kiểm tra và chuyển đổi trường 'image' thành mảng nếu nó là chuỗi JSON
        if (is_string($product->image)) {
            $paths = json_decode($product->image, true);
        } else {
            $paths = $product->image; // Nếu đã là mảng, không cần chuyển đổi
        }

        // Khởi tạo mảng mới để lưu các đường dẫn ảnh
        $newPaths = is_array($paths) ? $paths : [];

        // Kiểm tra và lưu trữ ảnh mới nếu có
        if ($request->hasFile('image')) {

            // Lấy chỉ số của ảnh cần thay thế
            $replaceIndex = $request->input('replace_index');
            foreach ($request->file('image') as $index => $file) {
                //tên tệp mới
                $newname = 'PRO_' . time() . '_' . uniqid() . '.' . $file->getClientOriginalExtension();

                if (isset($replaceIndex[$index]) && isset($newPaths[$replaceIndex[$index]])) {


                    // Kiểm tra xem ảnh mới có trùng tên với ảnh cũ không
                    if (basename($newPaths[$replaceIndex[$index]]) !== $newname) {
                        // Xóa ảnh cũ
                        Storage::disk('public')->delete($newPaths[$replaceIndex[$index]]);
                    }

                    // Tạo tệp mới
                    $path = $file->storeAs('imgs', $newname, 'public');

                    // Thay thế ảnh cũ bằng ảnh mới
                    $newPaths[$replaceIndex[$index]] = $path;
                } else {

                    // Thêm ảnh mới nếu giá trị null hoặc không có chỉ số thay thế

                    $path = $file->storeAs('imgs', $newname, 'public');
                    $newPaths[] = $path;
                }
            }
        }
        $data = [
            'name' => $request->name,
            'product_code' => $request->product_code,
            'image' => json_encode($newPaths),
            'price' => $request->price,
            'is_hot' => $request->is_hot,
            'status' => $request->status,
            'description' => $request->description,
            'short_description' => $request->short_description,
            'category_id' => $request->category_id,
            'brand_id' => $request->brand_id


        ];
        $product->update($data);

        return response()->json($product->load('variants', 'category', 'brand'), 200);
    }
    //update-product

    public function delete($id, Request $request)
    {
        $product = Product::find($id);
        if ($product) {
            // Kiểm tra nếu trường 'image' tồn tại và là chuỗi
            if ($product->image && is_string($product->image)) {
                // Trường hợp image là chuỗi JSON hợp lệ
                $paths = json_decode($product->image, true);
                if (json_last_error() === JSON_ERROR_NONE && is_array($paths)) {
                    // Xóa tất cả các ảnh trong mảng
                    foreach ($paths as $path) {
                        if (Storage::disk('public')->exists($path)) {
                            Storage::disk('public')->delete($path);
                        }
                    }
                } else {
                    // Trường hợp image không phải là chuỗi JSON hợp lệ, xử lý nó như một đường dẫn đơn lẻ
                    if (Storage::disk('public')->exists($product->image)) {
                        Storage::disk('public')->delete($product->image);
                    }
                }
            }

            // Xóa sản phẩm
            $product->delete();
        }

        return response()->json($product, 200);
    }





    public function getProductDetails($id)
    {
        $product = Product::with('variants', 'category', 'brand')->find($id);


        if ($product) {
            // Kiểm tra nếu trường 'image' tồn tại và là chuỗi
            if ($product->image && is_string($product->image)) {
                // Trường hợp image là chuỗi JSON hợp lệ
                $images = json_decode($product->image, true);
                if (json_last_error() === JSON_ERROR_NONE && is_array($images)) {
                    $product->images = $images;
                } else {
                    // Trường hợp image không phải là chuỗi JSON hợp lệ, xử lý nó như một đường dẫn đơn lẻ
                    $product->images = [$product->image];
                }
            } else {
                // Trường hợp không có ảnh hoặc dữ liệu không hợp lệ
                $product->images = []; // Gán mảng trống cho 'images'
            }
        }

        return response()->json($product, 200);
    }
}
