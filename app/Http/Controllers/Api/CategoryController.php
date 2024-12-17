<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Category;
use Illuminate\Http\Request;
use Symfony\Component\HttpFoundation\Response;

class CategoryController extends Controller
{
    public function index(Request $request)
    {
        $key = $request->query('key'); // Lấy giá trị của query key

        if ($key === "") {
            // Nếu key trống, trả về tất cả các danh mục
            $categories = Category::all();
        } else {
            // Nếu key không trống, lọc danh mục theo key
            $categories = Category::where('name', 'LIKE', '%' . $key . '%')->get();
        }

        return response()->json($categories, 200);
    }

    public function show($id)
    {
        try {
            $cate = Category::query()->find($id);
            if ($cate) {
                return response()->json($cate);
            }
            return response()->json([
                'message' => "Không tìm thấy bản ghi tương ứng"
            ], Response::HTTP_NOT_FOUND);
        } catch (\Throwable $th) {
            return response()->json([
                'status' => false,
                'message' => $th->getMessage()
            ], Response::HTTP_EXPECTATION_FAILED);
        }
    }

    public function store(Request $request)
    {
        $request->validate([
            'name' => 'required',
            'slug' => 'required',
        ]);

        Category::create($request->all());
        return response()->json("Success", 200);
    }

    public function update(Request $request, $id)
    {

        $category = Category::findOrFail($id);
        if ($category->products()->exists()) {
            return response()->json([
                'status' => false,
                'message' => 'Không thể sửa danh mục vì nó vẫn còn sản phẩm liên kết'
            ], 409);
        }

        $request->validate([
            'name' => 'required',
            'slug' => 'required',
        ]);

        $category->update($request->all());
        return response()->json("Success", 200);
    }

    public function destroy($id)
{
    // Tìm danh mục theo ID
    $category = Category::query()->find($id);

    if ($category) {
        // Kiểm tra xem danh mục có liên kết với sản phẩm nào không
        if ($category->products()->exists()) {
            return response()->json([
                'status' => false,
                'message' => 'Không thể xóa danh mục vì nó vẫn còn sản phẩm liên kết'
            ], 409);
        }

        // Xóa danh mục nếu không có sản phẩm liên kết
        $category->delete();
        return response()->json([
            'status' => 'success',
            'message' => 'Xóa thành công !!!'
        ], Response::HTTP_OK);
    }

    return response()->json([
        'status' => false,
        'message' => 'Không tìm thấy bản ghi tương ứng'
    ], Response::HTTP_NOT_FOUND);
}

}
