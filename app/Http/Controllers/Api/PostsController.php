<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Posts;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;
use Symfony\Component\HttpFoundation\Response;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Storage;

class PostsController extends Controller
{
    public function index()
    {
        $posts = Posts::all();
        return response()->json($posts, Response::HTTP_OK);
    }

    public function show($id)
    {
        try {
            $posts = Posts::query()->find($id);
            if ($posts) {
                return response()->json($posts);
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

    public function store(Request $request)
    {
        $validate = Validator::make(
            $request->all(),
            [
                'title' => ['required', 'max:255'],
                'image' => ['required'],
                'content' => ['required']
            ],
            [
                'title.required' => 'Tiêu đề không được để trống',
                'title.max' => 'Tiêu đề không quá 255 ký tự',
                'image.required' => 'Ảnh tiêu đề không được để trống',
                'content.required' => 'Nội dung bài viết không được để trống',
            ]
        );

        if ($validate->fails()) {
            return response()->json([
                'status' => false,
                'message' => $validate->errors()->toArray()
            ], Response::HTTP_UNPROCESSABLE_ENTITY);
        }

        // Lấy dữ liệu yêu cầu ảnh và xử lí ảnh
        $data = $request->except('image');
        $data['image'] = "";

        if ($request->hasFile('image')) {
            // Lấy tệp ảnh
            $image = $request->file('image');
            // Đổi tên ảnh dựa vào tiêu đề bài viết (title)
            $imagePosts = $data['title'] . '_' . time() . '.' . $image->getClientOriginalExtension();
            $path_img = $image->storeAs('images/posts_title_image', $imagePosts, 'public');
            $data['image'] = $path_img;
        }

        // Lấy user_id với role là admin hoặc employee 
        $user_ids = DB::table('users')->whereIn('role', ['admin', 'employee'])->pluck('id')->toArray();

        // Nếu không có user_id nào
        if (empty($user_ids)) {
            return response()->json([
                'status' => false,
                'message' => 'Không tìm thấy người dùng để đăng bài viết'
            ], Response::HTTP_FORBIDDEN);
        }

        // Lấy ngẫu nhiên id của user_id từ mảng $user_ids
        $data['user_id'] = $user_ids[array_rand($user_ids)];

        // Lấy thời gian hiện tại với 'now()' khi tạo bài viết
        $data['posting_date'] = now();

        $id = Posts::create($data);

        return response()->json([
            'status' => 'success',
            'message' => 'Thêm bài viết thành công !!!',
            'data' => $id
        ],  Response::HTTP_CREATED);
    }

    public function update(Request $request, $id)
    {
        $validate = Validator::make(
            $request->all(),
            [
                'title' => ['required', 'max:255'],
                'image' => ['required'],
                'content' => ['required']
            ],
            [
                'title.required' => 'Tiêu đề không được để trống',
                'title.max' => 'Tiêu đề không quá 255 ký tự',
                'image.required' => 'Ảnh tiêu đề không được để trống',
                'content.required' => 'Nội dung bài viết không được để trống',
            ]
        );

        if ($validate->fails()) {
            return response()->json([
                'status' => false,
                'message' => $validate->errors()->toArray()
            ], Response::HTTP_UNPROCESSABLE_ENTITY);
        }

        $post = Posts::find($id);
        if (!$post) {
            return response()->json([
                'status' => false,
                'message' => 'Không tìm thấy bản ghi tương ứng'
            ], Response::HTTP_NOT_FOUND);
        }

        $data = $request->except('image');

        // Gọi tới trường title
        if (!isset($data['title'])) {
            $data['title'] = $post->title;
        }

        // Xử lí ảnh
        if ($request->hasFile('image')) {
            // Lấy tệp ảnh
            $image = $request->file('image');
            // Đổi tên ảnh dựa vào tiêu đề bài viết (title)
            $imagePosts = $data['title'] .  '_' . time() . '.' . $image->getClientOriginalExtension();
            $path_img = $image->storeAs('images/posts_title_image', $imagePosts, 'public');
            $data['image'] = $path_img;
        }

        // xóa ảnh cũ khi có ảnh mới
        if ($post->image) {
            Storage::disk('public')->delete($post->image);
        }

        // // Lấy user_id với role_id là 1, 2
        // $user_ids = DB::table('users')->whereIn('role_id', [1, 2])->pluck('id')->toArray();

        // // Nếu không có user_id nào
        // if (empty($user_ids)) {
        //     return response()->json([
        //         'status' => false,
        //         'message' => 'Không tìm thấy người dùng để đăng bài viết'
        //     ], Response::HTTP_FORBIDDEN);
        // }

        // // Lấy ngẫu nhiên id của user_id từ mảng $user_ids
        // $data['user_id'] = $user_ids[array_rand($user_ids)];

        // Lấy role hiện tại của bài viết
        $role_id = $post->role;

        // Lấy thời gian hiện tại với 'now()' khi tạo bài viết
        $data['posting_date'] = now();

        $post->update($data);

        return response()->json([
            'status' => 'success',
            'message' => 'Cập nhật bài viết thành công !!!',
            'data' => $post
        ],  Response::HTTP_OK);
    }

    public function destroy($id)
    {
        $id = Posts::query()->find($id);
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
    //     $posts = Posts::onlyTrashed()->find($id);
    //     if ($posts) {
    //         $posts->restore();
    //         return response()->json([
    //             'message' => 'Khôi phục thành công',
    //             'data' => $posts
    //         ], Response::HTTP_OK);
    //     }
    //     return response()->json([
    //         'status' => false,
    //         'message' => 'Không tìm thấy bản ghi'
    //     ], Response::HTTP_NOT_FOUND);
    // }
}
