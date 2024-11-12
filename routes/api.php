<?php

use App\Http\Controllers\Api\AuthController;
use App\Http\Controllers\Api\BonutsPointsController;
use App\Http\Controllers\Api\FavouriteProductsController;
use App\Http\Controllers\Api\PostsController;
use App\Http\Controllers\Api\PostDetailsController;
use App\Http\Controllers\Api\ReviewsController;
use App\Http\Controllers\Api\UserController;
use App\Models\User;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Hash;
use Illuminate\Support\Facades\Route;
use Illuminate\Validation\ValidationException;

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

//TODO: API login/logout
Route::prefix('/account')->group(function () {
    // Route đăng nhập
    Route::post('/login', [AuthController::class, 'login'])->name('login');
    // Route đăng ký
    Route::post('/register', [AuthController::class, 'register']);
    // Route quên mật khẩu
    Route::post('/forgot-password', [AuthController::class, 'forgotPassword']);
    // Route đặt lại mật khẩu
    Route::post('/reset-password/{token}', [AuthController::class, 'resetPassword']);
    // Route đăng xuất
    Route::middleware('auth:sanctum')->post('/logout', [AuthController::class, 'logout']);
});

//TODO: API token xác thực với Laravel Sanctum
Route::middleware(['auth:sanctum'])->group(function () {
    Route::get('/users');
});

//TODO: API tài khoản người dùng
Route::prefix('/users')->group(function () {
    // Route tìm kiếm
    Route::get('/search', [UserController::class, 'search']);
    // Route lấy tất cả user
    Route::get('/', [UserController::class, 'index']);
    // Route lấy user theo id
    Route::get('/{id}', [UserController::class, 'show']);
    // Route thêm
    Route::post('/', [UserController::class, 'store']);
    // Route update
    Route::post('/{id}', [UserController::class, 'update']);
    // Route xóa
    Route::delete('/{id}', [UserController::class, 'destroy']);
    // Route khôi phục bản ghi khi xóa mềm
    Route::patch('/restore/{id}', [UserController::class, 'restore']);
    // Lọc theo trạng thái
    Route::get('/filter/status', [UserController::class, 'filterByStatus']);
    // Lọc theo chức vụ (role)
    Route::get('/filter/role', [UserController::class, 'filterByRole']);
});

//TODO: API điểm thưởng
Route::apiResource('bonuts_points', BonutsPointsController::class);

//TODO: API sản phẩm yêu thích
Route::apiResource('favourite_products', FavouriteProductsController::class);

// TODO: API Quản lí bài viết
Route::apiResource('posts', PostsController::class);
// Route update post
Route::post('posts/{id}', [PostsController::class, 'update']);

// TODO: API Quản lí bình luận
Route::prefix('/reviews')->group(function () {
    // Lọc theo số sao
    Route::get('/filter/star', [ReviewsController::class, 'filterByStar']);
    // Lọc theo sản phẩm
    Route::get('/filter/pro', [ReviewsController::class, 'filterByPro']);
    Route::get('/', [ReviewsController::class, 'index']);
    Route::get('reviews/{id}', [ReviewsController::class, 'show']);
    Route::middleware(['auth:sanctum'])->group(function () {
        Route::post('products/{id}/review', [ReviewsController::class, 'storeProduct']);
        Route::post('posts/{id}/review', [ReviewsController::class, 'storePost']);
    });
});
