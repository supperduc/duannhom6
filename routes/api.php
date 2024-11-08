<?php

use App\Http\Controllers\Api\CartApiController;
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
Route::get('/cart/user/{userId}', [CartController::class, 'getCartByUserId']);
Route::resource('inventories', InventoryApiController::class);
Route::resource('cart', CartApiController::class);
Route::resource('categories', CategoryApiController::class);
