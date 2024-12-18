<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Order;
use App\Models\Cart;
use App\Models\User;
use Carbon\Carbon;
use App\Models\Category;
use App\Models\Brand;
use App\Models\Product;
use App\Models\Address;
use App\Models\VariantProduct;
use App\Models\OrderItem;
use Illuminate\Support\Facades\Mail;
use App\Mail\OrderCreatedMail;
use Illuminate\Support\Facades\DB;
use Illuminate\Http\Request;

class OrderController extends Controller
{
    // Hiển thị danh sách đơn hàng
    public function index(Request $request)
    {
        $query = Order::query();

        // Kiểm tra nếu có `order_code` trong request
        if ($request->has('order_code')) {
            $orderCode = $request->input('order_code');
            $query->where('order_code', 'LIKE', '%' . $orderCode . '%');
        }

        // Kiểm tra nếu có `payment_method` trong request
        if ($request->has('payment_method')) {
            $paymentMethod = $request->input('payment_method');
            $query->where('payment_method', 'LIKE', '%' . $paymentMethod . '%');
        }

        // Kiểm tra nếu có `status` trong request
        if ($request->has('status')) {
            $status = $request->input('status');
            $query->where('status', 'LIKE', '%' . $status . '%');
        }

        // Kiểm tra nếu có `user_id` trong request
        if ($request->has('user_id')) {
            $userId = $request->input('user_id');
            $query->where('user_id', $userId); // Lọc chính xác theo `user_id`
        }

        // Sắp xếp theo thời gian tạo mới nhất
        $query->orderBy('created_at', 'desc');

        // Lấy danh sách các đơn hàng kèm theo order_items và địa chỉ
        $orders = $query->with(['orderItems.product', 'address'])->get();

        return response()->json($orders, 200);
    }

    // Hiển thị chi tiết đơn hàng
    public function show($id)
    {
        $order = Order::with(['orderItems.product', 'address'])->findOrFail($id); // Lấy thông tin đơn hàng kèm theo các mục hàng
        return response()->json($order, 200);
    }

    // Cập nhật trạng thái đơn hàng
    public function updateStatus(Request $request, $id)
    {
        // Lấy đơn hàng
        $order = Order::find($id);
        if (!$order) {
            return response()->json(['error' => 'Order not found'], 404);
        }

        $newStatus = $request->status;

        // Kiểm tra trạng thái mới không trùng với trạng thái cũ
        if ($order->status === $newStatus) {
            return response()->json(['error' => 'Không được trùng trạng thái cũ'], 400);
        }

        // Danh sách trạng thái hợp lệ và quy tắc chuyển đổi
        $validTransitions = [
            'donhangdadat' => ['daxacnhanthongtintt', 'dahuy'], // Chờ xác nhận -> Đã xác nhận hoặc Hủy
            'daxacnhanthongtintt' => ['danggiaohang'],       // Đã xác nhận -> Đang giao hàng
            'danggiaohang' => ['dagiaohang'],       // Đang giao hàng -> Đã thanh toán
            'dagiaohang' => ['danhan'],            // Đã thanh toán -> Không thể chuyển đổi
            'danhan' => ['danhgia'],            // Đã thanh toán -> Không thể chuyển đổi
            'danhgia' => ['dangtrahang'],             // Hủy -> Không thể chuyển đổi
            'dahuy' => [],             // Hủy -> Không thể chuyển đổi
            'dangtrahang' => ['trahangthanhcong'],             // Hủy -> Không thể chuyển đổi
            'trahangthanhcong' => [],             // Hủy -> Không thể chuyển đổi
        ];

        $currentStatus = $order->status;

        // Kiểm tra trạng thái mới có hợp lệ không
        if (!isset($validTransitions[$currentStatus]) || !in_array($newStatus, $validTransitions[$currentStatus])) {
            return response()->json([
                'error' => 'Không thể quay lại trạng thái này',
                'current_status' => $currentStatus,
                'allowed_transitions' => $validTransitions[$currentStatus] ?? []
            ], 400);
        }

        // Cập nhật trạng thái mới
        $order->update(['status' => $newStatus]);

        return response()->json([
            'message' => 'Đổi trạng thái thành công',
            'order' => $order
        ], 200);
    }

    public function store(Request $request)
    {
        try {
            // Sử dụng transaction để đảm bảo tính toàn vẹn dữ liệu
            DB::beginTransaction();

            // Tạo đơn hàng mới
            $order = Order::create([
                'payment_method' => $request->payment_method,
                'address_id' => $request->address_id,
                'user_id' => $request->user_id,
                'status' => 'donhangdadat', // Trạng thái mặc định khi tạo mới
                'order_code' => $request->order_code ?? 'ORD-' . strtoupper(uniqid()), // Tạo mã đơn hàng
                'note' => $request->note,
                'discount' => $request->discount, // Logic mã giảm giá nếu cần
                'shipping' => $request->shipping,
                'order_price' => 0, // Tổng giá trị đơn hàng sẽ được cập nhật sau
            ]);

            // Lấy tất cả các mục từ giỏ hàng của người dùng
            $cartItems = Cart::where('user_id', $request->user_id)->get();

            if ($cartItems->isEmpty()) {
                return response()->json(['error' => 'Giỏ hàng trống'], 400);
            }

            // Lấy email từ bảng users dựa vào user_id
            $user = User::find($order->user_id);
            if (!$user || !$user->email) {
                return response()->json(['error' => 'User email not found'], 404);
            }

            // Tính tổng giá trị đơn hàng
            $orderPrice = 0;

            foreach ($cartItems as $cartItem) {
                // Kiểm tra trạng thái của sản phẩm
                $product = Product::find($cartItem->product_id);
                if (!$product || $product->status == 'deactive') {
                    return response()->json([
                        'error' => 'Trong hóa đơn có sản phẩm ngừng hoạt động',
                        'product_id' => $cartItem->product_id,
                    ], 400);
                }

                // Tìm sản phẩm trong bảng variant_products
                $variant = VariantProduct::where('product_id', $cartItem->product_id)
                    ->where('color', $cartItem->color)
                    ->where('size', $cartItem->size)
                    ->lockForUpdate() // Khóa bản ghi để tránh race condition
                    ->first();

                if (!$variant) {
                    return response()->json([
                        'error' => 'Không tìm thấy sản phẩm trong tồn kho',
                        'product_id' => $cartItem->product_id,
                    ], 404);
                }

                // Kiểm tra tồn kho
                if ($variant->stock < $cartItem->quantity) {
                    return response()->json([
                        'error' => 'Sản phẩm không đủ hàng tồn kho',
                        'product_id' => $cartItem->product_id,
                        'available_stock' => $variant->stock,
                    ], 400);
                }

                // Trừ tồn kho
                $variant->update([
                    'stock' => $variant->stock - $cartItem->quantity,
                ]);

                // Tạo dòng mới trong bảng order_items
                OrderItem::create([
                    'order_id' => $order->id,
                    'product_id' => $cartItem->product_id,
                    'color' => $cartItem->color,
                    'size' => $cartItem->size,
                    'price' => $cartItem->price,
                    'quantity' => $cartItem->quantity,
                    'total_price' => $cartItem->total_price,
                ]);

                // Cộng dồn tổng giá trị đơn hàng
                $orderPrice += $cartItem->total_price;
            }

            // Cập nhật tổng giá trị đơn hàng
            $order->update(['order_price' => $orderPrice]);

            // Xóa các mục trong bảng cart của người dùng
            Cart::where('user_id', $request->user_id)->delete();
            // // Gửi email sử dụng email từ bảng users
            // Mail::to($user->email)->send(new OrderCreatedMail($order));

            // Commit transaction
            DB::commit();

            return response()->json([
                'message' => 'Đặt hàng thành công',
                'order' => $order,
            ], 200);
        } catch (\Exception $e) {
            // Rollback nếu có lỗi
            DB::rollBack();

            return response()->json([
                'error' => 'Đã xảy ra lỗi khi đặt hàng',
                'message' => $e->getMessage(),
            ], 500);
        }
    }

    public function updateStatushuytrahang(Request $request, $id)
    {
        // Lấy đơn hàng
        $order = Order::with('items')->find($id); // Load quan hệ `items`

        if (!$order) {
            return response()->json(['error' => 'Order not found'], 404);
        }

        // Xác định trạng thái mới và lý do
        $newStatus = $request->input('status');
        $note = $request->input('note');

        $statusMap = [
            'donhangdadat' => 'Đơn hàng đã đặt',
            'daxacnhanthongtintt' => 'Đã xác nhận thông tin',
            'danggiaohang' => 'Đang giao hàng',
            'dagiaohang' => 'Đã giao hàng',
            'danhan' => 'Đã nhận',
            'danhgia' => 'Đánh giá',
            'dangtrahang' => 'Đang trả hàng',
            'trahangthanhcong' => 'Trả hàng thành công',
            'dahuy' => 'Đã hủy',
        ];

        // Định nghĩa các trạng thái chuyển đổi hợp lệ
        $validTransitions = [
            'donhangdadat' => ['daxacnhanthongtintt', 'dahuy'],
            'dagiaohang' => ['danhan'],
            'danhgia' => ['dangtrahang'],
            'danhan' => ['dangtrahang', 'danhgia'],
        ];

        // Kiểm tra trạng thái mới hợp lệ
        if (!isset($validTransitions[$order->status]) || !in_array($newStatus, $validTransitions[$order->status])) {
            $currentStatus = $statusMap[$order->status];
            $newStatusText = $statusMap[$newStatus];
            return response()->json([
                'error' => "Không thể chuyển từ trạng thái $currentStatus sang trạng thái $newStatusText",
            ], 400);
        }

        // Kiểm tra nếu trạng thái là danhgia hoặc danhan và đã hơn 3 ngày
        if (in_array($order->status, ['danhgia', 'danhan']) && $newStatus === 'dangtrahang') {
            $threeDaysAgo = now()->subDays(3);

            if ($order->updated_at < $threeDaysAgo) {
                return response()->json([
                    'error' => 'Cannot change to dangtrahang after 3 days from danhgia or danhan'
                ], 400);
            }
        }

        // Kiểm tra lý do nếu trạng thái yêu cầu lý do
        if (in_array($newStatus, ['dahuy', 'dangtrahang']) && !$note) {
            return response()->json(['error' => 'Reason (note) is required for this status'], 400);
        }

        // Nếu trạng thái mới là `dahuy`, cộng lại stock cho các sản phẩm
        $updatedStocks = [];
        if ($newStatus === 'dahuy') {
            if (!$order->items || $order->items->isEmpty()) {
                return response()->json(['error' => 'No items found for this order'], 400);
            }

            foreach ($order->items as $item) {
                // Tìm sản phẩm trong bảng `variant_products` theo product_id
                $variantProduct = VariantProduct::where('product_id', $item->product_id)->first();

                if ($variantProduct) {
                    // Cộng lại tồn kho: stock hiện tại + quantity trong order_items
                    $variantProduct->stock += $item->quantity;
                    $variantProduct->save();

                    // Lưu thông tin cập nhật để trả về
                    $updatedStocks[] = [
                        'variant_id' => $variantProduct->id,
                        'new_stock' => $variantProduct->stock,
                    ];
                }
            }

            // Kiểm tra số lần hủy của user trong ngày
            $cancelCount = Order::where('user_id', $order->user_id)
                ->where('status', 'dahuy')
                ->whereDate('updated_at', now()->toDateString())
                ->count();

            if ($cancelCount >= 5) {
                return response()->json([
                    'error' => 'Người dùng hiện tại đã hủy quá số lần (tối đa 5 lần)'
                ], 400);
            }

            $trahangCount = Order::where('user_id', $order->user_id)
                ->whereIn('status', ['trahangthanhcong', 'dangtrahang']) // Sử dụng whereIn để lọc theo nhiều trạng thái
                ->whereDate('updated_at', now()->toDateString())
                ->count();

            if ($trahangCount >= 5) {
                return response()->json([
                    'error' => 'Người dùng hiện tại đã trả hàng quá số lần (tối đa 5 lần)'
                ], 400);
            }
        }

        // Thực hiện cập nhật trạng thái và ghi chú
        $order->update([
            'status' => $newStatus,
            'note' => $note,
        ]);

        return response()->json([
            'message' => 'Order status updated successfully',
            'order' => $order,
            'updated_stocks' => $updatedStocks,
        ], 200);
    }

    public function updateAddress(Request $request, $orderId)
    {
        // Tìm đơn hàng theo ID
        $order = Order::find($orderId);
        if (!$order) {
            return response()->json(['error' => 'Đơn hàng không tồn tại'], 404);
        }

        // Kiểm tra trạng thái đơn hàng
        if ($order->status !== 'donhangdadat') {
            return response()->json(['error' => 'Không thể thay đổi địa chỉ khi đơn hàng đã xác nhận'], 403);
        }

        // Kiểm tra thời gian tạo đơn hàng
        $createdTime = new Carbon($order->created_at);
        $currentTime = Carbon::now();
        $timeDifference = $currentTime->diffInMinutes($createdTime);

        if ($timeDifference > 20) {
            return response()->json(['error' => 'Thời gian thay đổi địa chỉ đã hết.'], 403);
        }

        // Kiểm tra xem địa chỉ có thuộc về user_id của đơn hàng hay không
        $address = Address::where('id', $request->address_id)
            ->where('user_id', $order->user_id)
            ->first();

        if (!$address) {
            return response()->json(['error' => 'Địa chỉ không hợp lệ hoặc không thuộc về người dùng này'], 403);
        }

        // Cập nhật địa chỉ
        $order->update([
            'address_id' => $request->address_id,
        ]);

        return response()->json([
            'message' => 'Address updated successfully.',
            'order' => $order,
        ], 200);
    }
    public function getStatistics()
    {
        // Tính tổng doanh thu (Revenue) từ bảng orders
        $totalRevenue = (float) Order::sum('order_price');

        // Tính tổng số đơn hàng (Orders) từ bảng orders
        $totalOrders = (int) Order::count();

        // Tính tổng biển thể (Products) từ bảng variant_products
        $totalProducts = (int) VariantProduct::sum('stock');

        // Tính tổng doanh thu trong tháng hiện tại (Monthly Earning)
        $currentMonth = Carbon::now()->month;
        $currentYear = Carbon::now()->year;
        $monthlyEarning = (float) Order::whereYear('created_at', $currentYear)
            ->whereMonth('created_at', $currentMonth)
            ->sum('order_price');

        // Tính tổng số danh mục (Categories) từ bảng categories
        $totalCategories = (int) Category::count();

        // Tính tổng số sản phẩm từ bảng products
        $totalProductCount = (int) Product::count();

        // Tính tổng số đơn hàng chưa xử lý
        $pendingOrders = (int) Order::whereIn('status', ['donhangdadat', 'dangtrahang', 'dahuy'])->count();

        // Tính tổng số đơn hàng đã xử lý
        $processedOrders = (int) Order::whereIn('status', ['daxacnhanthongtintt', 'danggiaohang', 'dagiaohang', 'trahangthanhcong'])->count();

        // Tính tổng số đơn hàng thành công
        $successfulOrders = (int) Order::whereIn('status', ['danhan', 'danhgia'])->count();

        // Tính tỷ lệ đơn hàng thành công
        $successRate = $totalOrders > 0
            ? round(($successfulOrders / $totalOrders) * 100, 2) // Làm tròn 2 chữ số thập phân
            : 0;

        // Trả về kết quả
        return response()->json([
            'revenue' => $totalRevenue,
            'orders' => $totalOrders,
            'products' => $totalProducts, // Tổng số biển thể
            'monthly_earning' => $monthlyEarning,
            'categories' => $totalCategories,
            'product_count' => $totalProductCount, // Tổng số sản phẩm
            'pending_orders' => $pendingOrders, // Đơn hàng chưa xử lý
            'processed_orders' => $processedOrders, // Đơn hàng đã xử lý
            'successful_orders' => $successfulOrders, // Đơn hàng thành công
            'success_rate' => $successRate // Tỷ lệ đơn hàng thành công (%)
        ], 200);
    }


    public function getRevenueByDate(Request $request)
    {
        // Lấy dữ liệu ngày bắt đầu và kết thúc từ request
        $startDate = $request->input('start_date');
        $endDate = $request->input('end_date');

        // Xác định thời gian mặc định (nếu không có thời gian truyền vào)
        $startDate = $startDate ? Carbon::parse($startDate)->startOfDay() : Carbon::now()->subMonth()->startOfDay();
        $endDate = $endDate ? Carbon::parse($endDate)->endOfDay() : Carbon::now()->endOfDay();

        // Lọc và nhóm theo ngày
        $dailyRevenue = Order::selectRaw('DATE(created_at) as date, SUM(order_price) as total_revenue')
            ->whereBetween('created_at', [$startDate, $endDate])
            ->groupBy(DB::raw('DATE(created_at)'))
            ->orderBy('date', 'ASC')
            ->get()
            ->map(function ($item) {
                return [
                    'date' => $item->date,
                    'total_revenue' => (float) $item->total_revenue, // Ép về kiểu số
                ];
            });

        // Lọc và nhóm theo tháng
        $monthlyRevenueRaw = Order::selectRaw('YEAR(created_at) as year, MONTH(created_at) as month, SUM(order_price) as total_revenue')
            ->whereBetween('created_at', [$startDate, $endDate])
            ->groupBy(DB::raw('YEAR(created_at)'), DB::raw('MONTH(created_at)'))
            ->orderBy('year', 'ASC')
            ->orderBy('month', 'ASC')
            ->get();

        // Tạo danh sách đầy đủ các tháng trong năm hiện tại
        $currentYear = Carbon::now()->year;
        $fullMonthlyRevenue = [];

        for ($month = 1; $month <= 12; $month++) {
            $existingMonth = $monthlyRevenueRaw->firstWhere('month', $month);

            $fullMonthlyRevenue[] = [
                'year' => $currentYear,
                'month' => $month,
                'total_revenue' => $existingMonth ? (float) $existingMonth->total_revenue : 0, // Ép về kiểu số
            ];
        }

        // Lọc và nhóm theo năm
        $yearlyRevenue = Order::selectRaw('YEAR(created_at) as year, SUM(order_price) as total_revenue')
            ->whereBetween('created_at', [$startDate, $endDate])
            ->groupBy(DB::raw('YEAR(created_at)'))
            ->orderBy('year', 'ASC')
            ->get()
            ->map(function ($item) {
                return [
                    'year' => $item->year,
                    'total_revenue' => (float) $item->total_revenue, // Ép về kiểu số
                ];
            });

        // Trả về kết quả
        return response()->json([
            'daily_revenue' => $dailyRevenue,
            'monthly_revenue' => $fullMonthlyRevenue,
            'yearly_revenue' => $yearlyRevenue,
        ], 200);
    }
    public function getProductStatistics()
    {
        // Thống kê theo danh mục
        $categoryStatistics = Category::select('categories.id', 'categories.name')
            ->leftJoin('products', 'categories.id', '=', 'products.category_id') // Nối bảng categories và products
            ->leftJoin('variant_products', 'products.id', '=', 'variant_products.product_id') // Nối với bảng variant_products
            ->whereNull('products.deleted_at') // Loại trừ sản phẩm đã xóa mềm
            ->selectRaw('SUM(variant_products.stock) as total_stock, COUNT(DISTINCT products.id) as product_count')
            ->groupBy('categories.id', 'categories.name') // Nhóm theo id và name của categories
            ->get()
            ->map(function ($category) {
                return [
                    'id' => $category->id,
                    'name' => $category->name,
                    'product_count' => (int) $category->product_count,
                    'total_stock' => (int) $category->total_stock,
                ];
            });

        // Thống kê theo hãng
        $brandStatistics = Brand::select('brands.id', 'brands.name')
            ->leftJoin('products', 'products.brand_id', '=', 'brands.id') // Nối đúng trường brand_id
            ->leftJoin('variant_products', 'products.id', '=', 'variant_products.product_id')
            ->whereNull('products.deleted_at') // Loại trừ sản phẩm đã xóa mềm
            ->selectRaw('SUM(variant_products.stock) as total_stock, COUNT(DISTINCT products.id) as product_count')
            ->groupBy('brands.id', 'brands.name') // Nhóm theo đúng bảng `brands`
            ->get()
            ->map(function ($brand) {
                return [
                    'id' => $brand->id,
                    'name' => $brand->name,
                    'product_count' => (int) $brand->product_count,
                    'total_stock' => (int) $brand->total_stock,
                ];
            });

        // Trả về kết quả
        return response()->json([
            'category_statistics' => $categoryStatistics,
            'brand_statistics' => $brandStatistics,
        ], 200);
    }
    public function ProductStatisticss()
    {
        // Thống kê theo danh mục
        $categoryStatistics = Category::select('categories.id', 'categories.name')
            ->leftJoin('products', 'categories.id', '=', 'products.category_id')  // Kiểm tra tên cột đúng
            ->leftJoin('order_items', 'products.id', '=', 'order_items.product_id')
            ->selectRaw(' SUM(order_items.quantity) as total_quantity')
            ->groupBy('categories.id', 'categories.name')
            ->get()
            ->map(function ($category) {
                return [
                    'id' => $category->id,
                    'name' => $category->name,
                    'total_quantity' => (int) $category->total_quantity,
                ];
            });


        // Thống kê theo hãng
        $brandStatistics = Brand::select('brands.id', 'brands.name')
            ->leftJoin('products', 'brands.id', '=', 'products.brand_id') // Liên kết bảng products và brands
            ->leftJoin('order_items', 'products.id', '=', 'order_items.product_id') // Liên kết bảng products và order_items
            ->selectRaw(' SUM(order_items.quantity) as total_quantity')
            ->groupBy('brands.id', 'brands.name')
            ->get()
            ->map(function ($brand) {
                return [
                    'id' => $brand->id,
                    'name' => $brand->name,
                    'total_quantity' => (int) $brand->total_quantity,
                ];
            });

        // Trả về kết quả
        return response()->json([
            'category_statistics' => $categoryStatistics,
            'brand_statistics' => $brandStatistics,
        ], 200);
    }
    public function getMonthlySpending(Request $request)
    {
        // Xác định user_id và tháng muốn thống kê từ request
        $request->validate([
            'user_id' => 'required|exists:users,id', // Kiểm tra xem user có tồn tại trong bảng users không
            'month' => 'required|integer|between:1,12', // Tháng phải nằm trong khoảng 1 đến 12
            'year' => 'required|integer', // Năm phải là một số hợp lệ
        ]);

        $userId = $request->user_id;
        $month = $request->month;
        $year = $request->year;

        // Tính tổng số tiền tiêu của người dùng trong tháng và năm đã cho
        $totalSpent = Order::where('user_id', $userId)
            ->whereYear('created_at', $year)  // Lọc theo năm
            ->whereMonth('created_at', $month)  // Lọc theo tháng
            ->sum('order_price');  // Tính tổng số tiền tiêu

        // Trả về kết quả
        return response()->json([
            'user_id' => $userId,
            'month' => $month,
            'year' => $year,
            'total_spent' => (float) $totalSpent, // Chuyển về kiểu float cho kết quả chính xác
        ], 200);
    }
    public function getReturningCustomersStatistics(Request $request)
    {
        // Lọc theo ngày, tháng, năm (nếu có)
        $startDate = $request->start_date ? Carbon::parse($request->start_date) : null;
        $endDate = $request->end_date ? Carbon::parse($request->end_date) : null;

        // Query cơ bản để lấy danh sách khách hàng quay lại mua hàng
        $query = Order::selectRaw('user_id, COUNT(*) as order_count')
            ->groupBy('user_id')
            ->having('order_count', '>', 1); // Chỉ lấy những người mua hàng nhiều hơn 1 lần

        // Lọc theo ngày tạo đơn hàng nếu có
        if ($startDate && $endDate) {
            $query->whereBetween('created_at', [$startDate->startOfDay(), $endDate->endOfDay()]);
        } elseif ($startDate) {
            $query->where('created_at', '>=', $startDate->startOfDay());
        } elseif ($endDate) {
            $query->where('created_at', '<=', $endDate->endOfDay());
        }

        // Lấy danh sách user_id của khách hàng quay lại mua hàng
        $returningUsers = $query->pluck('user_id')->toArray();

        // Thống kê số lượng khách hàng quay lại mua hàng theo ngày, tháng, năm
        $statistics = Order::whereIn('user_id', $returningUsers)
            ->selectRaw("
                DATE(created_at) as date,
                MONTH(created_at) as month,
                YEAR(created_at) as year,
                COUNT(DISTINCT user_id) as returning_customers
            ")
            ->groupBy('date', 'month', 'year')
            ->orderBy('year')
            ->orderBy('month')
            ->orderBy('date')
            ->get();

        return response()->json([
            'statistics' => $statistics
        ], 200);
    }
    public function getUserSpendingDetailed(Request $request)
    {
        // Validate request
        $request->validate([
            'user_id' => 'required|exists:users,id',
            'start_date' => 'required|date',
            'end_date' => 'required|date|after_or_equal:start_date',
            'group_by' => 'nullable|in:month,year', // Mặc định không nhóm nếu không chỉ định
        ]);

        // Lấy thông tin từ request
        $userId = $request->user_id;
        $startDate = Carbon::parse($request->start_date)->startOfDay();
        $endDate = Carbon::parse($request->end_date)->endOfDay();
        $groupBy = $request->group_by;

        // Lấy tổng chi tiêu của người dùng trong khoảng thời gian
        $query = Order::where('user_id', $userId)
            ->whereBetween('created_at', [$startDate, $endDate]);

        // Tính tổng chi tiêu theo nhóm (nếu có)
        if ($groupBy === 'month') {
            $data = $query->selectRaw('YEAR(created_at) as year, MONTH(created_at) as month, SUM(order_price + shipping - discount) as total_spending')
                ->groupBy('year', 'month')
                ->orderBy('year', 'asc')
                ->orderBy('month', 'asc')
                ->get();
        } elseif ($groupBy === 'year') {
            $data = $query->selectRaw('YEAR(created_at) as year, SUM(order_price + shipping - discount) as total_spending')
                ->groupBy('year')
                ->orderBy('year', 'asc')
                ->get();
        } else {
            $data = $query->selectRaw('SUM(order_price + shipping - discount) as total_spending')
                ->first();
        }

        // Trả về kết quả
        return response()->json([
            'user_id' => $userId,
            'start_date' => $startDate->toDateString(),
            'end_date' => $endDate->toDateString(),
            'group_by' => $groupBy,
            'data' => $data,
        ], 200);
    }
    public function getTopSpendingUsers()
    {
        $currentMonth = now()->month;
        $currentYear = now()->year;

        // Truy vấn lấy top 10 người dùng tiêu nhiều nhất trong tháng hiện tại
        $topUsers = Order::selectRaw('user_id, SUM(order_price + shipping - discount) as total_spending')
            ->whereYear('created_at', $currentYear)
            ->whereMonth('created_at', $currentMonth)
            ->groupBy('user_id')
            ->orderByDesc('total_spending')
            ->take(10)
            ->with('user:id,name,email') // Gắn thông tin người dùng
            ->get();

        // Trả về kết quả
        return response()->json([
            'month' => $currentMonth,
            'year' => $currentYear,
            'top_users' => $topUsers,
        ], 200);
    }
    public function getNewUsersThisWeek()
    {
        // Lấy ngày đầu tuần (Thứ Hai) và cuối tuần (Chủ Nhật) hiện tại
        $startOfWeek = now()->startOfWeek(); // Mặc định là Thứ Hai
        $endOfWeek = now()->endOfWeek(); // Mặc định là Chủ Nhật

        // Lấy danh sách người dùng mới đăng ký trong tuần hiện tại
        $newUsers = User::whereBetween('created_at', [$startOfWeek, $endOfWeek])
            ->select('id', 'name', 'email', 'created_at')
            ->orderBy('created_at', 'desc')
            ->get();

        // Tổng số người dùng mới
        $totalNewUsers = $newUsers->count();

        // Trả về kết quả
        return response()->json([
            'week_start' => $startOfWeek->toDateString(),
            'week_end' => $endOfWeek->toDateString(),
            'total_new_users' => $totalNewUsers,
            'new_users' => $newUsers,
        ], 200);
    }
}
