<?php

use App\Http\Controllers\Api\VerifiEmailController;
use Illuminate\Support\Facades\Route;
use App\Http\Controllers\Api\AuthController;
use App\Http\Controllers\Api\BonutsPointsController;
use App\Http\Controllers\Api\PostsController;
use App\Http\Controllers\Api\ReviewsController;
use App\Http\Controllers\Api\UserController;
use App\Http\Controllers\Api\CategoryController;
use App\Http\Controllers\Api\FavouriteProductController;
use App\Http\Controllers\Api\BrandController;
use App\Http\Controllers\Api\OrderController;
use App\Http\Controllers\Api\VariantProductController;
use App\Http\Controllers\Api\CartController;

use App\Http\Controllers\Api\VoucherController;
use App\Http\Controllers\PaymentController;

use App\Http\Controllers\Api\AddressController;
use App\Http\Controllers\Api\ProductController;
use App\Http\Controllers\Api\ShippingController;

/*
|--------------------------------------------------------------------------
| API Routes
|--------------------------------------------------------------------------
|
| Here is where you can register API routes for your application. These
| routes are loaded by the RouteServiceProvider and all of them will
| be assigned to the "api" middleware group. Make something great!
|
*/

Route::prefix('products')->group(function () {
    Route::get('/', [ProductController::class, 'listProduct'])->name('listProduct');
    Route::post('/ids', [ProductController::class, 'getProductsByIds'])->name('getProductsByIds');
    Route::post('/add', [ProductController::class, 'addProduct'])->name('addProduct');
    Route::post('/update/{id}', [ProductController::class, 'updateProduct'])->name('updateProduct');
    Route::delete('/{id}', [ProductController::class, 'delete'])->name('delete');
    Route::get('/details/{id}', [ProductController::class, 'getProductDetails'])->name('getProductDetails');
    Route::post('/bulk', [ProductController::class, 'getBulk'])->name('getBulk');
    Route::get('/trashed', [ProductController::class, 'getTrashedProducts'])->name('getTrashedProducts');
    Route::get('/top-view', [ProductController::class, 'topViewedProducts'])->name('topViewedProducts');
    Route::get('/top-selling', [ProductController::class, 'topSellingProducts'])->name('topSellingProducts');
    Route::get('/hot', [ProductController::class, 'hotProducts'])->name('hotProducts');
    // Route::get('/all', [ProductController::class, 'getAllProducts']);
});

Route::prefix('vouchers')->group(function () {
    // Route::middleware(['auth:sanctum', 'role:admin'])->group(function () {
    Route::get('/', [VoucherController::class, 'listVoucher'])->name('listVoucher');
    // });
    Route::post('/add', [VoucherController::class, 'createVoucher'])->name('createVoucher');
    Route::get('/{id}', [VoucherController::class, 'show'])->name('show');
    Route::post('/update/{id}', [VoucherController::class, 'update'])->name('update');
    Route::delete('/delete/{id}', [VoucherController::class, 'delete'])->name('delete');
    Route::post('/apply-voucher', [VoucherController::class, 'applyVoucher'])->name('applyVoucher');
    Route::post('/trashed', [VoucherController::class, 'getTrashedVoucher'])->name('getTrashedVoucher');
    Route::post('/addUser', [VoucherController::class, 'addUserToVoucher'])->name('addUserToVoucher');
});


//TODO: API login/logout
Route::prefix('/account')->group(function () {
    // Route đăng nhập
    Route::post('/login', [AuthController::class, 'login'])->name('login');
    // Route đăng ký
    Route::post('/register', [AuthController::class, 'register']);
    // Route gửi xác thực email
    Route::post('email/verification-notification', [VerifiEmailController::class, 'sendVerificationEmail']);
    // Route xác thực email
    Route::get('email/verify/{id}/{hash}', [VerifiEmailController::class, 'verifyEmail'])->middleware(['signed'])->name('verification.verify');
    // Route quên mật khẩu
    Route::post('/forgot-password', [AuthController::class, 'forgotPassword']);
    // Route đặt lại mật khẩu
    Route::post('/reset-password', [AuthController::class, 'resetPassword']);
    // Route đăng xuất
    Route::middleware('auth:sanctum')->post('/logout', [AuthController::class, 'logout']);
});

Route::prefix('/users')->group(function () {
    // Route::middleware(['auth:sanctum', 'role:admin'])->group(function () {
    Route::get('/', [UserController::class, 'index']);
    // });
    Route::middleware(['auth:sanctum'])->group(function () {
        Route::post('/update/{id}', [UserController::class, 'update']);
    });
    Route::get('/{id}', [UserController::class, 'show']);
    Route::post('/add', [UserController::class, 'store']);
    Route::delete('/{id}', [UserController::class, 'destroy']);
    Route::patch('/restore/{id}', [UserController::class, 'restore']);
});

Route::prefix('bonuts_points')->middleware('auth:sanctum')->group(function () {
    // Lấy tất cả điểm thưởng và các chức năng CRUD liên quan
    Route::get('/', [BonutsPointsController::class, 'index']);
    Route::get('/{id}', [BonutsPointsController::class, 'show']);
    Route::put('/{id}', [BonutsPointsController::class, 'update']);
    Route::delete('/{id}', [BonutsPointsController::class, 'destroy']); // Route khôi phục bản ghi khi xóa mềm
    Route::patch('/restore/{id}', [BonutsPointsController::class, 'restore']); // Điểm danh
    Route::post('/check_in', [BonutsPointsController::class, 'checkIn']); // Tiêu điểm
    Route::post('/spend_points', [BonutsPointsController::class, 'spendPoints']); // Gửi đánh giá
    Route::post('/submit_review', [BonutsPointsController::class, 'submitReview']);
});

Route::prefix('posts')->group(function () {
    // TODO: API Quản lí bài viết
    Route::apiResource('/', PostsController::class);
    // Route update post
    Route::post('/{id}', [PostsController::class, 'update']);
    // Route khôi phục bản ghi khi xóa mềm
    Route::patch('/restore/{id}', [PostsController::class, 'restore']);
});

// TODO: API Quản lí bình luận
Route::prefix('reviews')->group(function () {
    Route::get('/', [ReviewsController::class, 'index']);
    Route::get('reviews/{id}', [ReviewsController::class, 'show']);
    Route::delete('/{id}', [ReviewsController::class, 'destroy']);
    Route::middleware(['auth:sanctum'])->group(function () {
        Route::post('/order_item/{order_item_id}', [ReviewsController::class, 'storeOrderItem']);
        Route::post('posts/{id}/review', [ReviewsController::class, 'storePost']);
    });
    Route::apiResource('/', ReviewsController::class);
    // Route khôi phục bản ghi khi xóa mềm
    Route::patch('/restore/{id}', [ReviewsController::class, 'restore']);
});

Route::prefix('brands')->group(function () {
    Route::get('/', [BrandController::class, 'index']); // Lấy danh sách thương hiệu
    Route::post('/', [BrandController::class, 'store']); // Thêm mới thương hiệu
    Route::get('/{id}', [BrandController::class, 'show']); // Lấy chi tiết thương hiệu
    Route::post('/{id}', [BrandController::class, 'update']); // Cập nhật thương hiệu
    Route::delete('/{id}', [BrandController::class, 'destroy']); // Xóa thương hiệu
});

Route::prefix('orders')->group(function () {
    Route::get('/new-users-this-week', [OrderController::class, 'getNewUsersThisWeek']);
    Route::get('/top-spending-users', [OrderController::class, 'getTopSpendingUsers']);
    Route::get('/statistics', [OrderController::class, 'getStatistics']);
    Route::get('/statisticss', [OrderController::class, 'ProductStatisticss']);
    Route::get('/', [OrderController::class, 'index']); // Danh sách đơn hàng
    Route::get('/getProductStatistics', [OrderController::class, 'getProductStatistics']);
    Route::get('/{id}', [OrderController::class, 'show']); // Chi tiết đơn hàng
    Route::post('/{id}/update-status', [OrderController::class, 'updateStatus']); // Cập nhật trạng thái đơn hàng
    Route::post('/{id}/updatehuytrahang', [OrderController::class, 'updateStatushuytrahang']); // Cập nhật trạng thái đơn hàng
    Route::post('/orders', [OrderController::class, 'store']);
    Route::post('/{id}/address', [OrderController::class, 'updateAddress']);
    Route::post('/statistics', [OrderController::class, 'getStatistics']);
    Route::post('/RevenueByDate', [OrderController::class, 'getRevenueByDate']);
    Route::post('/getMonthlySpending', [OrderController::class, 'getMonthlySpending']);
    Route::post('/statistics/returning-customers', [OrderController::class, 'getReturningCustomersStatistics']);
    Route::post('/user-spending-detailed', [OrderController::class, 'getUserSpendingDetailed']);
});

// Route tính phí vận chuyển
Route::post('/calculate-shipping-fee', [ShippingController::class, 'calculateFeeForOrder']);

Route::prefix('variants')->group(callback: function () {
    Route::get('/', [VariantProductController::class, 'index']); // Lấy danh sách biến thể
    Route::get('/unique-values', [VariantProductController::class, 'getUniqueColorsAndSizes']);
    Route::post('/', [VariantProductController::class, 'store']); // Thêm biến thể
    Route::get('/{id}', [VariantProductController::class, 'show']); // Lấy thông tin biến thể
    Route::get('/product/{id}', [VariantProductController::class, 'findByProductId']);
    Route::post('/update/{id}', [VariantProductController::class, 'update']); // Cập nhật biến thể
    Route::delete('/{id}', [VariantProductController::class, 'destroy']); // Xóa biến thể

});

Route::prefix('cart')->group(function () {
    Route::get('/user/{user_id}', [CartController::class, 'getUserCart']);
    Route::post('/add', [CartController::class, 'add']);           // Thêm sản phẩm mới vào giỏ hàng
    Route::put('/edit/{id}', [CartController::class, 'update']);      // Sửa sản phẩm trong giỏ hàng theo ID
    Route::delete('/delete/{id}', [CartController::class, 'delete']); // Xóa sản phẩm trong giỏ hàng theo ID
    Route::delete('/deleteuser/{user_id}', [CartController::class, 'deleteUserCart']); // Xóa sản phẩm trong giỏ hàng theo ID
});

Route::prefix('category')->group(function () {
    Route::get('/', [CategoryController::class, 'index']);
    Route::get('/{id}', [CategoryController::class, 'show']);
    Route::post('/', [CategoryController::class, 'store']);           // Thêm sản phẩm mới vào giỏ hàng
    Route::post('/{id}', [CategoryController::class, 'update']);      // Sửa sản phẩm trong giỏ hàng theo ID
    Route::delete('/{id}', [CategoryController::class, 'destroy']); // Xóa sản phẩm trong giỏ hàng theo ID
});
//cong thanh toan
Route::post('/vnpay_payment', [PaymentController::class, 'vnpay_payment']);
Route::get('/vnpay/callback', [PaymentController::class, 'vnpay_callback'])->name('vnpay.callback');


Route::prefix('address')->group(function () {
    Route::get('/', [AddressController::class, 'index']);
    Route::post('/', [AddressController::class, 'store']);
    Route::get('/{id}', [AddressController::class, 'show']);
    Route::post('/{id}', [AddressController::class, 'update']);
    Route::delete('/{id}', [AddressController::class, 'destroy']);
});

Route::prefix('favourites')->group(function () {
    Route::post('/', [FavouriteProductController::class, 'store']); // Thêm yêu thích
    Route::get('/', [FavouriteProductController::class, 'index']); // Danh sách yêu thích
    Route::post('/delete', [FavouriteProductController::class, 'destroy']); // Xóa yêu thích
});
