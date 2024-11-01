<?php

use Illuminate\Support\Facades\Route;

use App\Http\Controllers\CategoryController;
use App\Http\Controllers\CartsController;
use App\Http\Controllers\ProductController;

Route::resource('products', ProductController::class);

Route::middleware('auth')->get('/cart', [CartsController::class, 'showCart'])->name('cart.show');
Route::resource('categories', CategoryController::class);
Route::get('/carts', [CartsController::class, 'showCart'])->name('carts.show');
Route::prefix('admin')->group(function () {
    Route::get('{any?}', function ($any = null) {
        return view('admin');
    })->where('any', '.*');
});

Route::middleware('auth')->group(function () {
    Route::post('/cart/add', [CartsController::class, 'addToCart']);
    Route::put('/cart/update/{id}', [CartsController::class, 'updateCart']);
    Route::delete('/cart/remove/{id}', [CartsController::class, 'removeFromCart']);
    Route::get('/cart', [CartsController::class, 'getCart']);
});
