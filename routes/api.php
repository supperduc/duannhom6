<?php

use App\Http\Controllers\Api\BonutsPointsController;
use App\Http\Controllers\Api\FavouriteProductsController;
use App\Http\Controllers\Api\PostsController;
use App\Http\Controllers\Api\PostDetailsController;
use App\Http\Controllers\Api\ReviewsController;
use App\Http\Controllers\Api\UserController;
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

// Route::middleware('auth:sanctum')->get('/user', function (Request $request) {
//     return $request->user();
// });

//TODO: API tài khoản người dùng
Route::apiResource('users', UserController::class);
// Route khôi phục bản ghi khi xóa mềm
Route::patch('users/restore/{id}', [UserController::class, 'restore']);

//TODO: API điểm thưởng
Route::apiResource('bonuts_points', BonutsPointsController::class);
// Route khôi phục bản ghi khi xóa mềm
Route::patch('bonuts_points/restore/{id}', [BonutsPointsController::class, 'restore']);

//TODO: API sản phẩm yêu thích
Route::apiResource('favourite_products', FavouriteProductsController::class);
// Route khôi phục bản ghi khi xóa mềm
Route::patch('favourite_products/restore/{id}', action: [FavouriteProductsController::class, 'restore']);

// TODO: API Quản lí bài viết
Route::apiResource('posts', PostsController::class);
// Route khôi phục bản ghi khi xóa mềm
Route::patch('posts/restore/{id}', [PostsController::class, 'restore']);

// TODO: API Quản lí bình luận
Route::apiResource('reviews', ReviewsController::class);
// Route khôi phục bản ghi khi xóa mềm
Route::patch('reviews/restore/{id}', [ReviewsController::class, 'restore']);
