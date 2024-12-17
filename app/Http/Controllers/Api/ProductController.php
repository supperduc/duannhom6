<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Cart;
use App\Models\Category;
use App\Models\OrderItem;
use App\Models\Product;
use App\Models\Variant;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Storage;
use Symfony\Component\HttpFoundation\Response;

class ProductController extends Controller
{

    public function listProduct(Request $request)
    {
        $query = Product::with('variants', 'category', 'brand');

        $hasFilters = false;

        $filters = [
            'status' => 'LIKE',
            'category_id' => 'LIKE',
            'brand_id' => 'LIKE',
        ];

        // Kiểm tra nếu có từ khóa tìm kiếm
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

        // Áp dụng các filters
        foreach ($filters as $key => $operator) {
            if ($request->has($key)) {
                $value = $request->input($key);
                $query->where($key, $operator === 'like' ? 'like' : $operator, $operator === 'like' ? "%$value%" : $value);
            }
        }

        // Lọc theo khoảng giá
        if ($request->has('price_min') && $request->has('price_max')) {
            $query->whereBetween('price', [$request->price_min, $request->price_max]);
        }

        // Lọc theo màu sắc
        if ($request->has('color') && !empty($request->color)) {
            $hasFilters = true;
            $color = $request->color;
            $query->whereHas('variants', function ($q) use ($color) {
                $q->where('color', $color);
            });
        }

        //lọc theo size
        if ($request->has('size') && !empty($request->size)) {
            $hasFilters = true;
            $size = $request->size;
            $query->whereHas('variants', function ($q) use ($size) {
                $q->where('size', $size);
            });
        }

        // Xử lý phân trang hoặc lấy tất cả sản phẩm
        if ($request->has('page') && $request->page > 0) {
            $listProduct = $query->paginate(12); // 12 sản phẩm mỗi trang
        } else {
            $listProduct = $query->get();
        }

        return response()->json($listProduct, 200);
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
        // Kiểm tra nếu sản phẩm có trong giỏ hàng hoặc đơn hàng
        $inCart = Cart::where('product_id', $id)->exists();
        $inOrderItems = OrderItem::where('product_id', $id)->exists();
        if ($inCart || $inOrderItems) {
            return response()->json(['error' => 'Không thể chỉnh sửa sản phẩm vì nó đang có trong giỏ hàng hoặc đơn hàng.'], 400);
        }
        // Kiểm tra và chuyển đổi trường 'image' thành mảng nếu nó là chuỗi JSON
        if (is_string($product->image)) {
            $paths = json_decode($product->image, true);
        } else {
            $paths = $product->image; // Nếu đã là mảng, không cần chuyển đổi
        }

        // Xóa tất cả ảnh cũ
        if (is_array($paths)) {
            foreach ($paths as $path) {
                Storage::disk('public')->delete($path); // Xóa file ảnh cũ
            }
        }

        // Khởi tạo mảng mới để lưu các đường dẫn ảnh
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

        $data = [
            'name' => $request->name,
            'product_code' => $request->product_code,
            'image' => $paths, // Lưu trữ ảnh mới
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
        // Kiểm tra nếu sản phẩm có trong giỏ hàng
        $cartItems = Cart::where('product_id', $id)->exists();
        if ($cartItems) {
            return response()->json([
                'status' => false,
                'message' => 'Không thể xóa sản phẩm vì nó đang có trong giỏ hàng'
            ], 409);
        }

        // Kiểm tra nếu sản phẩm có trong đơn hàng
        $orderItems = OrderItem::where('product_id', $id)->exists();
        if ($orderItems) {
            return response()->json([
                'status' => false,
                'message' => 'Không thể xóa sản phẩm vì nó đang có trong đơn hàng'
            ], 409);
        }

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
        return response()->json([
            'status' => 'success',
            'message' => 'Xóa thành công !!!'
        ], Response::HTTP_OK);
    }

    return response()->json([
        'status' => false,
        'message' => 'Không tìm thấy bản ghi tương ứng'
    ], Response::HTTP_NOT_FOUND);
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


    //details-product chi tiết chỉ 1 sản phẩm
    public function getProductDetails($id)
    {
        $product = Product::with('variants', 'category', 'brand')->find($id);

        if ($product) {
            //tăng lượt view
            $product->increment('view');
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

    // Phương thức để tính trung bình số sao
    public function getAverageRatingAttribute()
    {
        $reviews = $this->orderItems()->with('reviews')->get()->pluck('reviews')->flatten();
        if ($reviews->count() > 0) {
            return $reviews->avg('star');
        } else {
            return 0; // Hoặc giá trị mặc định nào đó
        }
    }

    //lấy danh sách nhiều sản phẩm theo id
    public function getBulk(Request $request)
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

        // Nếu không có ID nào được cung cấp, trả về lỗi
        return response()->json(['error' => 'No product IDs provided'], 400);
    }
    //lấy danh sách nhiều sản phẩm theo id
    public function getProductsByIds(Request $request)
    {
        // Kiểm tra xem có tham số 'ids' trong yêu cầu không
        if ($request->has('ids') && is_array($request->ids)) {
            // Lấy danh sách ID từ yêu cầu
            $ids = $request->ids;

            // Lấy các sản phẩm theo ID
            $products = Product::with('variants', 'category', 'brand', 'orderItems.reviews')
                ->whereIn('id', $ids)
                ->get();

            // Thêm trung bình số sao cho từng sản phẩm
            $products->each(function ($product) {
                $reviews = $product->orderItems->pluck('reviews')->flatten();
                $product->average_rating = $reviews->count() > 0 ? $reviews->avg('star') : 0;
                $product->total_reviews = $reviews->count();
            });

            return response()->json($products, 200);
        }

        // Nếu không có ID nào được cung cấp, trả về lỗi
        return response()->json(['error' => 'No product IDs provided'], 400);
    }


    //top 10 lượt view
    public function topViewedProducts()
    {
        // Lấy các sản phẩm có trạng thái "active", xếp hạng theo lượt xem từ cao xuống thấp, và giới hạn kết quả trả về là 10 sản phẩm
        $topProducts = Product::with('variants') // Tải biến thể
            ->where('status', 'active') // Lọc chỉ các sản phẩm có trạng thái "active"
            ->orderBy('view', 'desc') // Xếp hạng theo lượt xem từ cao xuống thấp
            ->take(10) // Giới hạn kết quả trả về là 10 sản phẩm
            ->get();
        // Lọc các sản phẩm mà không có variants
        $filteredTopProducts = $topProducts->filter(function ($product) {
            return $product->relationLoaded('variants') && $product->variants->isNotEmpty();
        });
        return response()->json($filteredTopProducts->values(), 200);
    }


    //top 10 sản phẩm bán chay không dùng is_hot
    public function topSellingProducts()
    {
        // Truy vấn để lấy top 10 sản phẩm bán chạy
        $topProducts = OrderItem::select('product_id', DB::raw('SUM(quantity) as total_quantity'))
            // Nối với bảng 'orders' dựa trên 'order_id' của bảng 'order_items'
            ->join('orders', 'order_items.order_id', '=', 'orders.id')
            // Nối với bảng 'products' dựa trên 'product_id' của bảng 'order_items'
            ->join('products', 'order_items.product_id', '=', 'products.id')
            // Điều kiện chỉ lấy các đơn hàng có trạng thái 'danhan' (đã nhận hàng)
            ->where('orders.status', 'danhan')
            // Điều kiện chỉ lấy các sản phẩm có trạng thái 'active'
            ->where('products.status', 'active')
            // Nhóm kết quả theo 'product_id' để tính tổng số lượng bán cho từng sản phẩm riêng biệt
            ->groupBy('product_id')
            // Sắp xếp kết quả theo tổng số lượng bán, từ cao xuống thấp
            ->orderBy('total_quantity', 'desc')
            // Giới hạn kết quả trả về là 10 sản phẩm
            ->take(10)
            // Tải thông tin sản phẩm liên quan thông qua quan hệ 'product' và tải cả biến thể (nếu có)
            ->with(['product.variants'])
            ->get();
        // Lọc các sản phẩm có variants là null
        $filteredTopProducts = $topProducts->filter(function ($orderItem) {
            return $orderItem->product->relationLoaded('variants') && $orderItem->product->variants->isNotEmpty();
        });
        return response()->json($filteredTopProducts->values(), 200);
    }
    public function hotProducts()
    {
        // Lấy các sản phẩm có trạng thái "active" và "is_hot" là "yes"
        $hotProducts = Product::where('status', 'active')  // Lọc chỉ các sản phẩm có trạng thái "active"
            ->where('is_hot', 'yes')    // Lọc chỉ các sản phẩm có thuộc tính "is_hot" là "yes"
            ->get();                    // Lấy tất cả các sản phẩm phù hợp
        // Lọc các sản phẩm mà không có variants
        $filteredhotProducts = $hotProducts->filter(function ($product) {
            return $product->relationLoaded('variants') && $product->variants->isNotEmpty();
        });
        return response()->json($filteredhotProducts->values(), 200);
    }
}
