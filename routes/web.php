<?php

use Illuminate\Support\Facades\Route;
use App\Http\Controllers\OrderController;
use App\Http\Controllers\BrandController;
use App\Http\Controllers\VariantProductController;

/*
|--------------------------------------------------------------------------
| Web Routes
|--------------------------------------------------------------------------
|
| Here is where you can register web routes for your application. These
| routes are loaded by the RouteServiceProvider and all of them will
| be assigned to the "web" middleware group. Make something great!
|
*/

Route::prefix('admin')->group(function () {
    Route::get('{any?}', function ($any = null) {
        return view('admin');
    })->where('any', '.*');
});
Route::get('/brands', [BrandController::class, 'index'])->name('brands.index');
Route::delete('/brands/{id}', [BrandController::class, 'destroy'])->name('brands.destroy');
Route::get('/brands/create', [BrandController::class, 'create'])->name('brands.create');
Route::post('/brands', [BrandController::class, 'store'])->name('brands.store');
Route::get('/brands/{id}/edit', [BrandController::class, 'edit'])->name('brands.edit');
Route::put('/brands/{id}', [BrandController::class, 'update'])->name('brands.update');

Route::get('/orders', [OrderController::class, 'index'])->name('orders.index'); // Hiển thị danh sách đơn hàng
Route::get('/orders/{id}', [OrderController::class, 'show'])->name('orders.show'); // Chi tiết đơn hàng và các mục hàng
Route::get('/orders/{id}/edit-status', [OrderController::class, 'editStatus'])->name('orders.editStatus');
Route::post('/orders/{id}/update-status', [OrderController::class, 'updateStatus'])->name('orders.updateStatus');

Route::resource('variants', VariantProductController::class);



