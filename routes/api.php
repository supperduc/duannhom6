<?php

use Illuminate\Http\Request;
use App\Http\Controllers\Api\BrandController;
use App\Http\Controllers\Api\OrderController;
use Illuminate\Support\Facades\Route;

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

Route::middleware('auth:sanctum')->get('/user', function (Request $request) {
    return $request->user();
});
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