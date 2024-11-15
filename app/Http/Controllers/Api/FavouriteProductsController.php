<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\FavouriteProducts;
use Illuminate\Http\Request;
use Symfony\Component\HttpFoundation\Response;

class FavouriteProductsController extends Controller
{
    public function index()
    {
        $favourite = FavouriteProducts::all();
        return response()->json($favourite, Response::HTTP_OK);
    }

    public function show($id)
    {
        try {
            $favourite = FavouriteProducts::query()->find($id);
            if ($favourite) {
                return response()->json($favourite);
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

    public function destroy($id)
    {
        $id = FavouriteProducts::query()->find($id);
        if ($id) {
            $id->delete();
            return response()->json([
                'message' => 'Xóa thành công'
            ], Response::HTTP_OK);
        }

        return response()->json([
            'status' => false,
            'message' => 'Không tìm thấy bản ghi'
        ], Response::HTTP_NOT_FOUND);
    }

    // public function restore($id)
    // {
    //     $favourite = FavouriteProducts::withTrashed()->find($id);
    //     if ($favourite) {
    //         $favourite->restore();
    //         return response()->json([
    //             'status' => "success",
    //             'message' => 'Khôi phục thành công',
    //             'data' => $favourite
    //         ], Response::HTTP_OK);
    //     }

    //     return response()->json([
    //         'status' => false,
    //         'message' => 'Không tìm thấy bản ghi'
    //     ], Response::HTTP_NOT_FOUND);
    // }
}
