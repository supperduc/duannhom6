<?php

use App\Http\Controllers\Api\CartApiController;
use App\Http\Controllers\Api\CartController as ApiCartController;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Route;

use App\Http\Controllers\Api\InventoryApiController;

use App\Http\Controllers\CartController;

use App\Http\Controllers\Api\CategoryApiController;


Route::prefix('users/{user_id}/categories')->group(function () {
    Route::get('/', [CategoryApiController::class, 'index'])->name('api.categories.index');
    Route::post('/', [CategoryApiController::class, 'store'])->name('api.categories.store');
    Route::get('/{id}', [CategoryApiController::class, 'show'])->name('api.categories.show');
    Route::put('/{id}', [CategoryApiController::class, 'update'])->name('api.categories.update');
    Route::delete('/{id}', [CategoryApiController::class, 'destroy'])->name('api.categories.destroy');
});



Route::middleware('auth:sanctum')->get('/user', function (Request $request) {
    return $request->user();
});
Route::get('/cart/user/{userId}', [CartApiController::class, 'getCartByUserId']);
Route::resource('inventories', InventoryApiController::class);
Route::resource('cart', CartApiController::class);
Route::resource('categories', CategoryApiController::class);


Route::prefix('cart')->group(function () {
    Route::get('/user/{user_id}', [CartApiController::class, 'getCartByUserId']);  // Lấy giỏ hàng của người dùng
    Route::post('/add', [CartApiController::class, 'store']);    // Thêm sản phẩm vào giỏ hàng
    Route::get('/', [CartApiController::class, 'index']);// Lấy danh sách các sản phẩm trong giỏ hàng (có thể lọc theo tên người dùng)
    Route::get('/{id}', [CartApiController::class, 'show']);  // Lấy chi tiết một sản phẩm trong giỏ hàng
    Route::put('/update/{id}', [CartApiController::class, 'update']);  // Cập nhật sản phẩm trong giỏ hàng
    Route::delete('/delete/{id}', [CartApiController::class, 'destroy']);  // Xóa một sản phẩm khỏi giỏ hàng
    Route::delete('/user/{user_id}', [CartApiController::class, 'deleteUserCart']); // Xóa tất cả sản phẩm trong giỏ hàng của người dùng
});
