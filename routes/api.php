<?php

use App\Http\Controllers\Api\CartApiController;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Route;
use App\Http\Controllers\Api\CategoryApiController;
use App\Http\Controllers\Api\InventoryApiController;

use App\Http\Controllers\CartController;




Route::prefix('cart')->group(function () {
    Route::post('/add', [CartController::class, 'add']);           // Thêm sản phẩm mới vào giỏ hàng
    Route::put('/edit/{id}', [CartController::class, 'edit']);      // Sửa sản phẩm trong giỏ hàng theo ID
    Route::delete('/delete/{id}', [CartController::class, 'delete']); // Xóa sản phẩm trong giỏ hàng theo ID
});


Route::middleware('auth:sanctum')->get('/user', function (Request $request) {
    return $request->user();
});
Route::get('/cart/user/{userId}', [CartController::class, 'getCartByUserId']);
Route::resource('inventories', InventoryApiController::class);
Route::resource('cart', CartApiController::class);
Route::resource('categories', CategoryApiController::class);
