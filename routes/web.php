<?php

use App\Http\Controllers\ProductController;
use Illuminate\Support\Facades\Route;
use App\Http\Controllers\VoucherController;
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


Route::prefix('')->group(function () {
    Route::get('{any?}', function ($any = null) {
        return view('client');
    })->where('any', '.*');
});

Route::prefix('admin')->group(function () {
    Route::get('{any?}', function ($any = null) {
        return view('admin');
    })->where('any', '.*');
});