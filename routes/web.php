<?php

use Illuminate\Support\Facades\Route;
use App\Http\Controllers\CartController;
use App\Http\Controllers\CategoryController;
use App\Http\Controllers\InventoryController;

Route::resource('inventories', InventoryController::class);

Route::resource('categories', CategoryController::class);
Route::resource('carts', CartController::class);
Route::get('/cart', [CartController::class, 'index']);            // Trang hiển thị giỏ hàng
Route::get('/cart/create', [CartController::class, 'create']);     // Trang thêm sản phẩm vào giỏ hàng
Route::post('/cart/add', [CartController::class, 'add']);          // Xử lý thêm sản phẩm vào giỏ hàng
Route::get('/cart/edit/{id}', [CartController::class, 'edit']);    // Trang sửa sản phẩm trong giỏ hàng
Route::put('/cart/update/{id}', [CartController::class, 'update']); // Xử lý cập nhật sản phẩm trong giỏ hàng
Route::delete('/cart/delete/{id}', [CartController::class, 'delete']); // Xóa sản phẩm trong giỏ hàng

Route::get('/', function () {
    return view('welcome');
});