<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\BonutsPoints;
use Exception;
use Illuminate\Http\Request;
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
}
