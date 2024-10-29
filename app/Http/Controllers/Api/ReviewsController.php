<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Reviews;
use Illuminate\Http\Request;
use Symfony\Component\HttpFoundation\Response;

class ReviewsController extends Controller
{
    public function index()
    {
        $reviews = Reviews::all();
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

    public function restore($id)
    {
        $review = Reviews::withTrashed()->find($id);
        if ($review) {
            $review->restore();
            return response()->json([
                'status' => true,
                'message' => 'Khôi phục thành công !!!',
                'data' => $review
            ], Response::HTTP_OK);
        }
        return response()->json([
            'status' => false,
            'message' => 'Không tìm thấy đánh giá phù hợp !!!'
        ], Response::HTTP_NOT_FOUND);
    }

    // Chức năng phân loại bình luận theo số điểm star
    public function commentByStar(Request $request) {}
}
