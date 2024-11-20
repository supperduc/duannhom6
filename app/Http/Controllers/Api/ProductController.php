<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Category;
use App\Models\Product;
use App\Models\Variant;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Storage;

class ProductController extends Controller
{
    //list-product
    public function listProduct(Request $request)
    {
        $query = Product::with('variants', 'category', 'brand');
        // Áp dụng các bộ lọc
        $filters =
        [
            'name' => 'LIKE',
            'product_code' => 'LIKE',
            'is_hot' => 'LIKE',
            'status' => 'LIKE',
            'category_id' => '=',
            'brand_id' => '=',
        ];
        foreach ($filters as $key => $operator) {
            if ($request->has($key)) {
                $query->where($key, $operator, '%' . $request->$key . '%');
            }
        }
        //tìm kiếm theo name
        // if ($request->has('name')) {
        //     $query->where('name', 'LIKE', '%' . $request->name . '%');
        // }
        //tìm kiếm theo product_code
        // if ($request->has('product_code')) {
        //     $query->where('product_code', 'LIKE', '%' . $request->product_code . '%');
        // }
        // Lọc theo khoảng giá
        if ($request->has('price_min') && $request->has('price_max')) {
            $query->whereBetween('price', [$request->price_min, $request->price_max]);
        }
        //tìm kiếm theo is_hot
        // if ($request->has('is_hot')) {
        //     $query->where('is_hot', 'LIKE', '%' . $request->is_hot . '%');
        // }
        //tìm kiếm theo status
        // if ($request->has('status')) {
        //     $query->where('status', $request->status);
        // }
        // // Lọc theo created_at
        // if ($request->has('created_from') && $request->has('created_to')) {
        //     $query->whereBetween('created_at', [$request->created_from, $request->created_to]);
        // }
        // // Lọc theo updated_at
        // if ($request->has('updated_from') && $request->has('updated_to')) {
        //     $query->whereBetween('updated_at', [$request->updated_from, $request->updated_to]);
        // }
        //lọc theo category_id
        // if ($request->has('category_id')) {
        //     $query->where('category_id', $request->category_id);
        // }
        //lọc theo brand_id
        // if ($request->has('brand_id')) {
        //     $query->where('brand_id', $request->brand_id);
        // }
        //phân trang
        // Kiểm tra tham số page
        if ($request->has('page') && $request->page > 0) {
            $listProduct = $query->paginate(12);
        } else {
            $listProduct = $query->get();
        }

        // Thêm đường dẫn ảnh tạm thời cho mỗi sản phẩm
        // foreach ($listProduct as $product) {
        //     $images = json_decode($product->image, true);

        //     if (is_array($images) && !empty($images) && Storage::disk('public')->exists('imgs/' . $images[0])) {
        //         // Thêm thuộc tính thumbnail vào đối tượng sản phẩm
        //         $product->setAttribute('thumbnail', asset('storage/imgs/' . $images[0]));// Lấy ảnh đầu tiên làm ảnh đại diện
        //     } else {
        //         // Thêm thuộc tính thumbnail với ảnh mặc định nếu không có ảnh
        //         $product->setAttribute('thumbnail', asset('storage/default.jpg'));// Ảnh mặc định nếu không có ảnh
        //     }
        // }

        return response()->json($listProduct,200);
    }

    //lấy product theo id
    public function getProductsByIds(Request $request)
    {
        // Kiểm tra xem có tham số 'ids' trong yêu cầu không
        if ($request->has('ids') && is_array($request->ids)) {
            // Lấy danh sách ID từ yêu cầu
            $ids = $request->ids;

            // Lấy các sản phẩm theo ID
            $products = Product::with('variants', 'category', 'brand')
                ->whereIn('id', $ids)
                ->get();

            return response()->json($products, 200);
        }
    }
    //random_product-code
    protected function generateRandomProductCode($length = 8)
    {
        $characters = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';
        $charactersLength = strlen($characters);
        $randomString = 'PRO-';
        for ($i = 0; $i < 3; $i++) {
            $randomString .= $characters[rand(0, $charactersLength - 1)];
        }
        return $randomString;
    }
    //add-product
    public function addProduct(Request $request)
    {

        // Khởi tạo mảng $paths để lưu trữ đường dẫn các ảnh
        $paths = [];

        // Kiểm tra và lưu trữ ảnh mới nếu có
        if ($request->hasFile('image')) {
            foreach ($request->file('image') as $file) {
                // Tạo tên tệp mới
                $newname = 'PRO_' . time() . '_' . uniqid() . '.' . $file->getClientOriginalExtension();
                $path = $file->storeAs('imgs', $newname, 'public');
                $paths[] = $path; // Thêm đường dẫn ảnh vào mảng
            }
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



        return response()->json($product->load('variants', 'category', 'brand'),200);
    }

    //update-product
    // Nếu ảnh cũ trùng lặp thì giữ nguyên.

    // Chỉ sửa các ảnh cần sửa và giữ nguyên các ảnh khác.

    // Khi giá trị null, có thể thêm được ảnh mới vào
    public function updateProduct($id, Request $request)
    {


        $product = Product::find($id);
        // Kiểm tra và chuyển đổi trường 'image' thành mảng nếu nó là chuỗi JSON
        if (is_string($product->image)) {
            $paths = json_decode($product->image, true);
        } else {
            $paths = is_array($product->image) ? $product->image : []; // Nếu đã là mảng hoặc null, không cần chuyển đổi
            }



        // Khởi tạo mảng mới để lưu các đường dẫn ảnh
        $newPaths = is_array($paths) ? $paths :[];

        // Xóa các ảnh cũ nếu có
        foreach ($newPaths as $oldPath) {
            Storage::disk('public')->delete($oldPath);
        }
        // Khởi tạo lại mảng newPaths sau khi xóa ảnh cũ
        $newPaths = [];

        // Kiểm tra và lưu trữ ảnh mới nếu có
        if ($request->hasFile('image')) {

            foreach ($request->file('image') as $file) {
                // Tạo tên tệp mới
                $newname = 'PRO_' . time() . '_' . uniqid() . '.' . $file->getClientOriginalExtension();
                // Lưu trữ ảnh mới
                $path = $file->storeAs('imgs', $newname, 'public');
                 // Thêm đường dẫn ảnh mới vào mảng
                $newPaths[] = $path;
            }
        }
        if (!$request->hasFile('image')) {
            foreach ($newPaths as $oldPath) {
                Storage::disk('public')->delete($oldPath);
            } $newPaths = [];
        }
        // // Kiểm tra và chuyển đổi trường 'image' thành mảng nếu nó là chuỗi JSON
        // if (is_string($product->image)) {
        //     $paths = json_decode($product->image, true);
        // }
        //      else { $paths = $product->image; // Nếu đã là mảng, không cần chuyển đổi
        //         }
            // // Lấy chỉ số của ảnh cần thay thế
            // $replaceIndex = $request->input('replace_index');
            // foreach ($request->file('image') as $index => $file) {
            //     //tên tệp mới
            //     $newname = 'PRO_' . time() . '_' . uniqid() . '.' . $file->getClientOriginalExtension();

            //     if (isset($replaceIndex[$index]) && isset($newPaths[$replaceIndex[$index]])) {


            //         // Kiểm tra xem ảnh mới có trùng tên với ảnh cũ không
            //         if (basename($newPaths[$replaceIndex[$index]]) !== $newname) {
            //             // Xóa ảnh cũ
            //             Storage::disk('public')->delete($newPaths[$replaceIndex[$index]]);
            //         }

            //         // Tạo tệp mới
            //         $path = $file->storeAs('imgs', $newname, 'public');

            //         // Thay thế ảnh cũ bằng ảnh mới
            //         $newPaths[$replaceIndex[$index]] = $path;
            //     } else {

            //         // Thêm ảnh mới nếu giá trị null hoặc không có chỉ số thay thế

            //         $path = $file->storeAs('imgs', $newname, 'public');
            //         $newPaths[] = $path;
            //     }
            // }
        // }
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

        return response()->json($product->load('variants', 'category', 'brand'),200);
    }

    //delete-product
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

    return response()->json($product,200);
}
// public function getAllProducts()
// {
//     // Lấy tất cả sản phẩm bao gồm cả những sản phẩm đã xóa mềm
//     $products = Product::withTrashed()->get();
//     return response()->json($products);
// }

// Lấy tất cả sản phẩm chỉ bao gồm những sản phẩm đã xóa mềm
public function getTrashedProducts()
{
    // Lấy tất cả sản phẩm chỉ bao gồm những sản phẩm đã xóa mềm
    $trashedProducts = Product::onlyTrashed()->get();
    return response()->json($trashedProducts);
}
 //details-product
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

    return response()->json($product,200);
}

}
