<?php

use App\Http\Controllers\Api\BonutsPointsController;
use App\Http\Controllers\Api\FavouriteProductsController;
use App\Http\Controllers\Api\PostsController;
use App\Http\Controllers\Api\PostDetailsController;
use App\Http\Controllers\Api\ReviewsController;
use App\Http\Controllers\Api\UserController;
use App\Http\Controllers\CategoryController;
use App\Models\User;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Hash;
use App\Http\Controllers\Api\BrandController;
use App\Http\Controllers\Api\OrderController;
use App\Http\Controllers\Api\VariantProductController;
use Illuminate\Support\Facades\Route;
use Illuminate\Validation\ValidationException;
use App\Http\Controllers\Api\ProductController;
use App\Http\Controllers\VoucherController;
use App\Http\Controllers\Api\InventoryApiController;
use App\Http\Controllers\Api\CartApiController;
use App\Http\Controllers\CartController;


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


Route::group(
    [
        'prefix' => 'products',
        'as' => 'products.'
    ],
    function () {
        Route::get('/', [ProductController::class, 'listProduct'])->name('listProduct');
        Route::post('/', [ProductController::class, 'listProduct'])->name('listProduct');
        Route::put('/', [ProductController::class, 'listProduct'])->name('listProduct');
        Route::get('/add', [ProductController::class, 'addProduct'])->name('addProduct');
        Route::post('/add', [ProductController::class, 'addProduct'])->name('addProduct');
        Route::get('/update/{id}', [ProductController::class, 'updateProduct'])->name('updateProduct');
        Route::post('/update/{id}', [ProductController::class, 'updateProduct'])->name('updateProduct');
        Route::delete('/delete/{id}', [ProductController::class, 'delete'])->name('delete');
        Route::get('/details/{id}', [ProductController::class, 'getProductDetails'])->name('getProductDetails');

    }
);

Route::prefix('vouchers')->group(function () {
    Route::get('/', [VoucherController::class, 'listVoucher']);
    Route::post('/', [VoucherController::class, 'createVoucher']);
    Route::get('/{id}', [VoucherController::class, 'show']);
    Route::put('/update/{id}', [VoucherController::class, 'update']);
    Route::delete('/delete/{id}', [VoucherController::class, 'delete']);
    Route::post('/products/{id}/apply-voucher', [VoucherController::class, 'applyVoucher']);
    Route::get('/products/{id}/apply-voucher', [VoucherController::class, 'applyVoucher']);
});


//TODO: API route tìm kiếm
Route::get('search', [UserController::class, 'search']);

//TODO: API token xác thực với Laravel Sanctum
Route::post('/login', function (Request $request) {
    $request->validate([
        'email' => 'required|email',
        'password' => 'required|min:4',
    ]);

    $user = User::where('email', $request->email)->first();

    if (!$user || !Hash::check($request->password, $user->password)) {
        throw ValidationException::withMessages([
            'email' => ['Thông tin không chính xác'],
        ]);
    }

    return response()->json([
        'token' => $user->createToken('API Token')->plainTextToken
    ]);
});
// ĐỊnh nghĩa route yêu cầu xác thực với auth:sanctum
Route::middleware('auth:sanctum')->get('/users', function (Request $request) {
    return response()->json($request->user());
});

//TODO: API tài khoản người dùng
Route::apiResource('users', UserController::class);
// Route update user
Route::post('users/{id}', [UserController::class, 'update']);
// Route khôi phục bản ghi khi xóa mềm
Route::patch('users/restore/{id}', [UserController::class, 'restore']);

//TODO: API điểm thưởng
Route::apiResource('bonuts_points', BonutsPointsController::class);
// Route khôi phục bản ghi khi xóa mềm
Route::patch('bonuts_points/restore/{id}', [BonutsPointsController::class, 'restore']);

//TODO: API sản phẩm yêu thích
Route::apiResource('favourite_products', FavouriteProductsController::class);
// Route khôi phục bản ghi khi xóa mềm
Route::patch('favourite_products/restore/{id}', action: [FavouriteProductsController::class, 'restore']);

// TODO: API Quản lí bài viết
Route::apiResource('posts', PostsController::class);
// Route update post
Route::post('posts/{id}', [PostsController::class, 'update']);
// Route khôi phục bản ghi khi xóa mềm
Route::patch('posts/restore/{id}', [PostsController::class, 'restore']);

// TODO: API Quản lí bình luận
Route::apiResource('reviews', ReviewsController::class);
// Route khôi phục bản ghi khi xóa mềm
Route::patch('reviews/restore/{id}', [ReviewsController::class, 'restore']);

Route::prefix('brands')->group(function () {
    Route::get('/', [BrandController::class, 'index']); // Lấy danh sách thương hiệu
    Route::post('/', [BrandController::class, 'store']); // Thêm mới thương hiệu
    Route::get('/{id}', [BrandController::class, 'show']); // Lấy chi tiết thương hiệu
    Route::put('/{id}', [BrandController::class, 'update']); // Cập nhật thương hiệu
    Route::delete('/{id}', [BrandController::class, 'destroy']); // Xóa thương hiệu
});

Route::get('/orders', [OrderController::class, 'index'])->name('api.orders.index'); // Danh sách đơn hàng
Route::get('/orders/{id}', [OrderController::class, 'show'])->name('api.orders.show'); // Chi tiết đơn hàng
Route::post('/orders/{id}/update-status', [OrderController::class, 'updateStatus'])->name('api.orders.updateStatus'); // Cập nhật trạng thái đơn hàng

Route::prefix('v1')->group(function () {
    Route::get('/variants', [VariantProductController::class, 'index']); // Lấy danh sách biến thể
    Route::post('/variants', [VariantProductController::class, 'store']); // Thêm biến thể
    Route::get('/variants/{id}', [VariantProductController::class, 'show']); // Lấy thông tin biến thể
    Route::put('/variants/{id}', [VariantProductController::class, 'update']); // Cập nhật biến thể
    Route::delete('/variants/{id}', [VariantProductController::class, 'destroy']); // Xóa biến thể
});

Route::resource('inventories', InventoryApiController::class);
Route::resource('cart', CartApiController::class);

Route::prefix('cart')->group(function () {
    Route::get('/user/{user_id}', [CartController::class, 'getUserCart']);
    Route::post('/add', [CartController::class, 'add']);           // Thêm sản phẩm mới vào giỏ hàng
    Route::put('/edit/{id}', [CartController::class, 'update']);      // Sửa sản phẩm trong giỏ hàng theo ID
    Route::delete('/delete/{id}', [CartController::class, 'delete']); // Xóa sản phẩm trong giỏ hàng theo ID
    Route::delete('/deleteuser/{user_id}', [CartController::class, 'deleteUserCart']); // Xóa sản phẩm trong giỏ hàng theo ID
});

Route::prefix('category')->group(function () {
    Route::get('/', [CategoryController::class, 'index']);
    Route::post('/', [CategoryController::class, 'store']);           // Thêm sản phẩm mới vào giỏ hàng
    Route::post('/{id}', [CategoryController::class, 'update']);      // Sửa sản phẩm trong giỏ hàng theo ID
    Route::delete('/{id}', [CategoryController::class, 'destroy']); // Xóa sản phẩm trong giỏ hàng theo ID
});