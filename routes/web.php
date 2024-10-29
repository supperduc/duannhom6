<?php

use App\Http\Controllers\ProductController;
use Illuminate\Support\Facades\Route;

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

Route::group(
    [
        'prefix'=>'products',
        'as'=>'products.'
    ],function(){
        Route::get('/',[ProductController::class,'listProduct'])->name('listProduct');
        Route::post('/',[ProductController::class,'listProduct'])->name('listProduct');
        Route::get('/add-product',[ProductController::class,'addProduct'])->name('addProduct');
        Route::post('/add-product',[ProductController::class,'addPostProduct'])->name('addPostProduct');
        Route::get('/update-product/{id}',[ProductController::class,'updateProduct'])->name('updateProduct');
        Route::put('/update-product/{id}',[ProductController::class,'updatePutProduct'])->name('updatePutProduct');
        Route::delete('/delete-product/{id}', [ProductController::class, 'delete'])->name('delete');
        Route::get('/details-products/{id}', [ProductController::class, 'getProductDetails'])->name('getProductDetails');

    }
);
