<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Posts;
use App\Models\Product;
use App\Models\Reviews;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Symfony\Component\HttpFoundation\Response;
use Illuminate\Support\Facades\Validator;

class ReviewsController extends Controller
{
    public function index(Request $request)
    {
        $star = $request->input('star');    // Lấy theo số sao
        $pro = $request->input('pro');      // Lấy theo sản phẩm
        $message = 'Danh sách đánh giá ';    // Thông báo lọc

        // Khởi tạo truy vấn
        $reviews = Reviews::query();

        //* Lọc theo số sao nếu có
        if ($star) {
            $reviews->where('star', $star);
            $message .= " với số sao '{$star}' ";
        }

        //* Tìm sản phẩm theo tên nếu có
        if ($pro) {
            $product = Product::where('name', $pro)->first();

            // Kiểm tra nếu sản phẩm không tồn tại
            if (!$product) {
                return response()->json([
                    'status' => false,
                    'message' => 'Sản phẩm không tồn tại'
                ], 400);
            }
            // Lọc theo product_id của sản phẩm tìm được
            $reviews->where('product_id', $product->id);
            $message .= "dành cho sản phẩm '{$pro}' ";
        }

        // Thực hiện truy vấn và lấy kết quả
        $filter = $reviews->get();

        // Kiểm tra xem có bình luận nào không
        if ($filter->isEmpty()) {
            return response()->json([
                'status' => false,
                'message' => 'Không tìm thấy đánh giá nào tưong ứng với điều kiện đã cho'
            ], Response::HTTP_NOT_FOUND);
        }

        // Trả về kết quả
        return response()->json([
            'status' => true,
            'message' => $message,
            'data' => $filter
        ], 200);

        return response()->json($reviews, Response::HTTP_OK);
    }

    public function show($id)
    {
        try {
            $review = Reviews::query()->find($id);
            if ($review) {
                return response()->json($review);
            }
            return response()->json([
                'message' => 'Không tìm thấy đánh giá phù hợp !!!'
            ], Response::HTTP_NOT_FOUND);
        } catch (\Throwable $th) {
            return response()->json([
                'status' => false,
                'message' => $th->getMessage()
            ], Response::HTTP_EXPECTATION_FAILED);
        }
    }


    public function storeProduct(Request $request, $id)
    {
        $validate = Validator::make(
            $request->all(),
            [
                'star' => ['required'],
                'content' => ['max:500'],
            ],
            [
                'star.required' => 'Vui lòng đánh giá số sao phù hợp',
                'content.max' => 'Nội dung bình luận không quá 500 ký tự'
            ]
        );

        if ($validate->fails()) {
            return response()->json([
                'status' => false,
                'errors' => $validate->errors()
            ], 442);
        }

        // Lấy sản phẩm từ ID trong URL
        $product = Product::find($id); // $id từ URL
        if (!$product) {
            return response()->json([
                'status' => false,
                'message' => 'Sản phẩm không tồn tại!!!'
            ], 404);
        }

        // Kiểm tra người dùng đã đăng nhập chưa
        $user = Auth::id();
        if (!$user) {
            return response()->json([
                'status' => false,
                'message' => 'Bạn phải đăng nhập để đánh giá!!!'
            ], 401);
        }

        // Tạo bản ghi mới và lưu vào biến
        $review = Reviews::create([
            'star' => $request->star,
            'content' => $request->content,
            'product_id' => $product->id,
            'user_id' => $user,
        ]);

        // Trả về phản hồi JSON với đối tượng vừa tạo
        return response()->json([
            'status' => 'success',
            'message' => 'Bình luận thành công !!!',
            'data' => [
                'id' => $review->id,
                'star' => $review->star,
                'content' => $review->content,
                'product_id' => $review->product_id,
                'user_id' => $review->user_id
            ]
        ], 201);
    }

    public function storePost(Request $request, $id)
    {
        $validate = Validator::make(
            $request->all(),
            [
                'content' => ['max:500']
            ],
            [
                'content.max' => 'Nội dung bình luận không quá 500 ký tự'
            ]
        );

        if ($validate->fails()) {
            return response()->json([
                'status' => false,
                'errors' => $validate->errors()
            ], 442);
        }

        // Lấy bài viết từ ID trong URL
        $post = Posts::find($id); // $id từ URL
        if (!$post) {
            return response()->json([
                'status' => false,
                'message' => 'Bài viết không tồn tại!!!'
            ], 404);
        }

        // Kiểm tra người dùng đã đăng nhập chưa
        $user = Auth::id();
        if (!$user) {
            return response()->json([
                'status' => false,
                'message' => 'Bạn phải đăng nhập để đánh giá!!!'
            ], 401);
        }

        // Tạo bản ghi mới và lưu vào biến
        $reviews = Reviews::create([
            'content' => $request->content,
            'post_id' => $post->id,
            'user_id' => $user,
        ]);

        // Trả về phản hồi JSON với đối tượng vừa tạo
        return response()->json([
            'status' => 'success',
            'message' => 'Bình luận thành công !!!',
            'data' => [
                'id' => $reviews->id,
                'content' => $reviews->content,
                'post_id' => $reviews->post_id,
                'user_id' => $reviews->user_id
            ]
        ], 201);
    }

    public function destroy($id)
    {
        $id = Reviews::query()->find($id);
        if ($id) {
            $id->delete();
            return response()->json([
                'status' => true,
                'message' => 'Xóa thành công !!!'
            ], Response::HTTP_OK);
        }
        return response()->json([
            'status' => false,
            'message' => 'Không tìm thấy đánh giá phù hợp !!!'
        ], Response::HTTP_NOT_FOUND);
    }
}
