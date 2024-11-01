<?php

use Illuminate\Http\Request;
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

use App\Http\Controllers\ProductController;
use App\Http\Controllers\VoucherController;

Route::group(
    [
        'prefix' => 'products',
        'as' => 'products.'
    ],
    function () {
        Route::get('/', [ProductController::class, 'listProduct'])->name('listProduct');
        Route::post('/', [ProductController::class, 'listProduct'])->name('listProduct');
        Route::put('/',[ProductController::class,'listProduct'])->name('listProduct');
        Route::get('/add-product', [ProductController::class, 'addProduct'])->name('addProduct');
        Route::post('/add-product', [ProductController::class, 'addPostProduct'])->name('addPostProduct');
        Route::get('/update-product/{id}', [ProductController::class, 'updateProduct'])->name('updateProduct');
        Route::put('/update-product/{id}', [ProductController::class, 'updatePutProduct'])->name('updatePutProduct');
        Route::delete('/delete-product/{id}', [ProductController::class, 'delete'])->name('delete');
        Route::get('/details-products/{id}', [ProductController::class, 'getProductDetails'])->name('getProductDetails');

    }
);
Route::get('/vouchers', [VoucherController::class, 'listVoucher']);
Route::post('/vouchers', [VoucherController::class, 'listVoucher']);
Route::get('/vouchers/create', [VoucherController::class, 'createGetVoucher']);
Route::post('/vouchers/create', [VoucherController::class, 'createVoucher']);
Route::get('/vouchers/{id}', [VoucherController::class, 'show']);
Route::get('/vouchers/update/{id}', [VoucherController::class, 'updateGet']);
Route::put('/vouchers/update/{id}', [VoucherController::class, 'update']);
Route::delete('/vouchers/delete/{id}', [VoucherController::class, 'delete']);
Route::post('/products/{id}/apply-voucher', [VoucherController::class, 'applyVoucher']);
Route::get('/products/{id}/apply-voucher', [VoucherController::class, 'applyVoucher']);
