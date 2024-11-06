<?php 
namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Category;
use Illuminate\Http\Request;
use Symfony\Component\HttpFoundation\Response;

class CategoryController extends Controller
{
    public function index()
    {
        $categories = Category::all();
        return response()->json($categories, 200);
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

        $request->validate([
            'name' => 'required',
            'slug' => 'required',
        ]);

        $category->update($request->all());
        return response()->json("Success", 200);
    }

    public function destroy($id) 
    {
        $id = Category::query()->find($id);
        if ($id) {
            $id->delete();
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