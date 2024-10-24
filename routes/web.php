<?php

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

Route::controller(\App\Http\Controllers\ProductController::class)
    ->name('products.')
    ->prefix('products/')
    ->group(function (){
        Route::get('/','index')->name('index');
        Route::get('create','create')->name('create');
        Route::post('store','store')->name('store');
        Route::get('edit/{id}','edit')->name('edit')
            ->where('id','[0-9]+');
        Route::put('update/{id}','update')->name('update')
            ->where('id','[0-9]+');
        Route::delete('destroy/{id}','destroy')->name('destroy')
            ->where('id','[0-9]+');
    });
