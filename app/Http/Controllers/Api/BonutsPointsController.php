<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\BonutsPoints;
use App\Models\CheckIn;
use App\Models\Reviews;
use Carbon\Carbon;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\Validator;
use Symfony\Component\HttpFoundation\Response;

class BonutsPointsController extends Controller
{
    public function index()
    {
        $bonutsPoints = BonutsPoints::all();
        return response()->json($bonutsPoints, Response::HTTP_OK);
    }

    public function show($id)
    {
        try {
            $point = BonutsPoints::query()->find($id);
            if ($point) {
                return response()->json($point);
            }
            return response()->json([
                'message' => 'Không tìm thấy bản ghi'
            ], Response::HTTP_NOT_FOUND);
        } catch (\Throwable $th) {
            return response()->json([
                'status' => false,
                'message' => $th->getMessage()
            ], Response::HTTP_EXPECTATION_FAILED);
        }
    }

    public function update(Request $request, $id)
    {
        $point = BonutsPoints::find($id);
        if (!$point) {
            return response()->json([
                'status' => false,
                'message' => 'Không tìm thấy bản ghi'
            ], Response::HTTP_NOT_FOUND);
        }

        $validation = Validator::make(
            $request->all(),  // Dữ liệu nhận từ request
            [
                'purchase_point' => ['required', 'integer', 'min:0'],
                'star_point' => ['required', 'integer', 'min:0'],
            ],
            [
                'purchase_point.required' => 'Trường "purchase_point" không được bỏ trống',
                'purchase_point.integer' => 'Trường "purchase_point" phải là số nguyên',
                'purchase_point.min' => 'Trường "purchase_point" phải lớn hơn 0',

                'star_point.required' => 'Trường "star_point" không được bỏ trống',
                'star_point.integer' => 'Trường "star_point" phải là số nguyên',
                'star_point.min' => 'Trường "star_point" phải lớn hơn 0',
            ]
        );

        if ($validation->fails()) {
            return response()->json([
                'status' => false,
                'message' => $validation->errors()
            ], Response::HTTP_UNPROCESSABLE_ENTITY);
        }

        $data = $request->only(['purchase_point', 'star_point']);
        $data['total_points'] = $data['purchase_point'] + $data['star_point'];

        $point->update($data);
        return response()->json([
            'status' => true,
            'message' => 'Cập nhật bản ghi thành công',
            'data' => $point->refresh() // Lấy bản ghi mới nhất
        ], Response::HTTP_OK);
    }

    public function destroy($id)
    {
        $id = BonutsPoints::query()->find($id);
        if ($id) {
            $id->delete();
            return response()->json([
                'status' => true,
                'message' => 'Xóa bản ghi thành công'
            ], Response::HTTP_OK);
        }
        return response()->json([
            'status' => false,
            'message' => 'Không tìm thấy bản ghi'
        ], Response::HTTP_NOT_FOUND);
    }

    // Khôi phục bản ghi với phương thức 'restore' nếu dùng xóa mềm
    // public function restore($id)
    // {
    //     // Tìm bản ghi
    //     $point = BonutsPoints::withTrashed()->find($id);
    //     if ($point) {
    //         $point->restore();
    //         return response()->json([
    //             'status' => 'success',
    //             'message' => 'Khôi phục thành công!!!',
    //             'data' => $point
    //         ], Response::HTTP_OK);
    //     }

    //     return response()->json([
    //         'status' => false,
    //         'message' => 'Không tìm thấy bản ghi tương ứng'
    //     ],  Response::HTTP_NOT_FOUND);
    // }

    //Điểm danh nhận điểm
    public function checkIn(Request $request)
{
    $user = Auth::user();
    $today = Carbon::today();

        // Lấy bản ghi bonusPoints của người dùng hoặc tạo mới nếu chưa tồn tại
        // Kiểm tra xem người dùng đã có bản ghi bonusPoints chưa
        $bonus = $user->bonusPoints;
        if (!$bonus) {
            // Nếu chưa có, tạo mới bản ghi bonusPoints
            $bonus = new BonutsPoints(['user_id' => $user->id, 'total_points' => 0]);
            $bonus->save();
        }

    // Kiểm tra xem người dùng đã điểm danh hôm nay chưa
    if ($bonus->last_check_in_date) {
        $lastCheckInDate = Carbon::parse($bonus->last_check_in_date);

        if ($lastCheckInDate->eq($today)) {
            return response()->json(['message' => 'Ban da diem danh hom nay roi'], 400);
        }

        // Kiểm tra điểm danh liên tiếp
        if ($lastCheckInDate->eq(Carbon::yesterday())) {
            $bonus->increment('consecutive_check_ins');
        } else {
            $bonus->consecutive_check_ins = 1;
        }
    } else {
        $bonus->consecutive_check_ins = 1;
    }

    // Cập nhật ngày điểm danh cuối cùng
    $bonus->last_check_in_date = $today;

    // Cộng điểm
    $bonus->increment('total_points', 10); // Nhận 10 xu khi điểm danh
    $bonus->save();

    return response()->json([
        'message' => 'Diem danh thanh cong',
        'Lan diem danh lien tiep'=>$bonus->consecutive_check_ins,
        'So diem'=>$bonus->total_points,
    ], 200);
}

    //Sử dụng điểm

    public function spendPoints(Request $request)
    {
        $user = Auth::user();
        $points = $request->input('points');
        $bonus = $user->bonusPoints;
        if ($bonus->total_points < $points) {
            return response()->json(['message' => 'Khong du diem de thuc hien giao dich'], 400);
        }
        $bonus->decrement('total_points', $points);
        $bonus->save();
        return response()->json([
            'message' => 'Thanh toan thanh cong',
            'So diem con lai la' => $bonus->total_points
        ], 200);
    }

    //Bình luận, đánh giá được điểm
    public function submitReview(Request $request)
    {
        $user = Auth::user();
        $reviewText = $request->input('review');
        $starRating = $request->input('star_rating'); // Nhận đầu vào đánh giá sao (nếu có)

        // Tạo bản ghi đánh giá
        Reviews::create([
            'user_id' => $user->id,
            'content' => $reviewText,
            'star_rating' => $starRating // Lưu đánh giá sao nếu có
        ]);

        // Lấy bản ghi bonusPoints của người dùng hoặc tạo mới nếu chưa tồn tại
        $bonus = $user->bonusPoints ?: new BonutsPoints(['user_id' => $user->id]);
        if (!$bonus->exists) {
            $bonus->save();
        }

        // Cộng điểm
        $bonus->increment('total_points', 20); // Nhận 20 xu khi viết đánh giá
        $bonus->increment('star_point', 20); // Tăng điểm đánh giá
        $bonus->save();

        return response()->json([
            'message' => 'Danh gia thanh cong',
            'So diem'=> $bonus->total_points,
            'So kiem duoc tu binh luan, danh gia'=> $bonus->star_point,
        ], 200);
    }


}
