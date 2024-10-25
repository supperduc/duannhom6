<?php

use Illuminate\Support\Facades\Route;

use App\Http\Controllers\CategoryController;

Route::resource('categories', CategoryController::class);


Route::prefix('admin')->group(function () {
    Route::get('{any?}', function ($any = null) {
        return view('admin');
    })->where('any', '.*');
});
