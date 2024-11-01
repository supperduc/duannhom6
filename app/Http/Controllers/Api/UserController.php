<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\User;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Storage;
use Illuminate\Support\Facades\Validator;
use Symfony\Component\HttpFoundation\Response;
use Illuminate\Support\Str;

class UserController extends Controller
{

    public function index()
    {
        // $users = User::query()->latest()->paginate(10);
        $users = User::all();
        return response()->json($users, Response::HTTP_OK);
    }


    public function store(Request $request)
    {
        $validate = Validator::make(
            $request->all(),
            [
                'name' => ['min:1', 'max:255'],
                'email' => ['required', 'email',],
                'phone' => ['min:10'],
                'address' => ['max:255'],
                'password' => ['required', 'min:4', 'max:255'],
                'role' => ['in:admin,employee,user']
            ],

            [
                'name.min' => 'Tên người dùng phải có ít nhất 1 ký tự',
                'name.max' => 'Tên người dùng không quá 255 ký tự',
                'email.required' => 'Email không được để trống',
                'email.email' => 'Email không đúng định dạng "VD: abc@gmail.com"',
                'phone.min' => 'Số điện thoại ít nhất là 10 số',
                'address.max' => 'Địa chỉ không quá 255 ký tự',
                'password.required' => 'Mật khẩu không được để trống',
                'password.min' => 'Mật khẩu phải có ít nhất 4 ký tự',
                'password.max' => 'Mật khẩu không quá 255 ký tự',
                'role.in' => 'Vai trò người dùng chỉ có thể là admin, employee hoặc user'
            ]
        );

        if ($validate->fails()) {
            return response()->json([
                'status' => false,
                'message' => $validate->errors()->toArray()
            ], Response::HTTP_UNPROCESSABLE_ENTITY);
        }

        // Lấy dữ liệu yêu cầu và xử lí ảnh
        $data = $request->except('image');
        $data['image'] = "";

        // Tạo mã user_code ngẫu nhiên và chuyển thành chuỗi in hoa với 'strtoupper'
        $data['user_code'] = 'USER-' . strtoupper(Str::random(3)) . rand(100, 999);

        if ($request->hasFile('image')) {
            // Lấy tệp ảnh
            $image = $request->file('image');
            // Đổi tên ảnh dựa vào name và user_code
            $avatarUser = $data['user_code'] . '_' . $data['name'] . '_' . time() . '.' . $image->getClientOriginalExtension();
            $path_img = $image->storeAs('images/avatar_users', $avatarUser, 'public');
            $data['image'] = $path_img;
        }

        // Trường 'status' luôn là 'active'
        $data['status'] = 'active';

        // Trường 'role' luôn là 'user'
        $data['role'] = 'user';

        // Mã hóa mật khẩu trước khi lưu vào database
        $data['password'] = bcrypt($data['password']);

        // Tạo bản ghi mới và lưu vào biến
        $id = User::create($data);

        // Trả về phản hồi JSON với đối tượng vừa tạo
        return response()->json([
            'status' => 'success',
            'message' => 'Thêm người dùng thành công !!!',
            // Trả về đối tượng, bao gồm cả id
            'data' => $id
        ], Response::HTTP_CREATED);
    }


    public function show($id)
    {
        try {
            $users = User::query()->find($id);
            if ($users) {
                return response()->json($users);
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


    public function update(Request $request, $id)
    {
        $validate = Validator::make(
            $request->all(),
            [
                'name' => ['min:1', 'max:255'],
                'email' => ['email'],
                'phone' => ['min:10'],
                'address' => ['max:255'],
                'password' => ['min:4', 'max:255'],
                'status' => ['in:active,deactive'],
                'role' => ['in:admin,employee,user']
            ],
            [
                'name.min' => 'Tên người dùng phải có ít nhất 1 ký tự',
                'name.max' => 'Tên người dùng không quá 255 ký tự',
                'email.email' => 'Email không đúng định dạng',
                'phone.min' => 'Số điện thoại ít nhất là 10 số',
                'address.max' => 'Địa chỉ không quá 255 ký tự',
                'password.min' => 'Mật khẩu phải có ít nhất 4 ký tự',
                'password.max' => 'Mật khẩu không quá 255 ký tự',
                'status.in' => 'Trạng thái chỉ có thể là active hoặc deactive',
                'role.in' => 'Vai trò người dùng chỉ có thể là admin, employee hoặc user'
            ]
        );

        if ($validate->fails()) {
            return response()->json([
                'status' => false,
                'message' => $validate->errors()->toArray()
            ], Response::HTTP_UNPROCESSABLE_ENTITY);
        }

        $user = User::find($id);
        if (!$user) {
            return response()->json([
                'status' => false,
                'message' => "Không tìm thấy bản ghi tương ứng"
            ], Response::HTTP_NOT_FOUND);
        }

        $data = $request->except('image', 'remove_avatar');

        // Chức năng xóa ảnh trong update khi người dùng muốn để ảnh trống
        if ($request->has('remove_avatar') && $request->remove_avatar == true) {
            if ($user->image) {
                // Xóa ảnh cũ
                Storage::disk('public')->delete($user->image);
                $data['image'] = null;  // Đặt ảnh về null
            }
        }

        // Gọi tới trường user_code và name trong bảng users
        $user_code = $user->user_code;
        $data['user_code'] = $user_code;

        $name = $user->name;
        $data['name'] = $name;

        if ($request->hasFile('image')) {
            // Lấy tệp ảnh
            $image = $request->file('image');
            // Đổi tên ảnh dựa vào name và user_code
            $avatarUser = $data['user_code'] . '_' . $data['name'] . '_' . time() . '.' . $image->getClientOriginalExtension();
            $path_img = $image->storeAs('images/avatar_users', $avatarUser, 'public');
            $data['image'] = $path_img;

            // Xóa ảnh cũ khi có ảnh mới
            if ($user->image) {
                Storage::disk('public')->delete($user->image);
            }
        }

        // Mã hóa mật khẩu trước khi lưu vào database
        if (isset($data['password'])) {
            $data['password'] = bcrypt($data['password']);
        } else {
            unset($data['password']);
        }

        // Cập nhật dữ liệu
        $user->update($data);

        // Tải lại dữ liệu người dùng
        $user->refresh();

        return response()->json([
            'status' => 'success',
            'message' => 'Cập nhật thành công!!!',
            'data' => $user
        ], Response::HTTP_OK);
    }



    public function destroy($id)
    {
        $id = User::query()->find($id);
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

    // Khôi phục bản ghi với phương thức 'restore' nếu dùng xóa mềm
    public function restore($id)
    {
        $user = User::withTrashed()->find($id);
        if ($user) {
            $user->restore();
            return response()->json([
                'status' => true,
                'message' => 'Khôi phục thành công!!!',
                'data' => $user
            ], Response::HTTP_OK);
        }

        return response()->json([
            'status' => false,
            'message' => 'Không tìm thấy bản ghi tương ứng'
        ],  Response::HTTP_NOT_FOUND);
    }

    // Chức năng tìm kiếm 
    public function search(Request $request)
    {
        $query = $request->input('query');  // Lấy từ khóa tìm kiếm

        // Tìm kiếm theo từ khóa
        $search = User::where('user_code', 'LIKE', "%{$query}%")
            ->orWhere('name',  'LIKE', "%{$query}%")
            ->orWhere('address',  'LIKE', "%{$query}%")
            ->orWhere('role',  'LIKE', "%{$query}%")
            ->get();

        // Kiểm tra xem có kết quả nào không
        if ($search->isEmpty()) {
            return response()->json([
                'status' => false,
                'message' => 'Không tìm thấy kết quả nào'
            ], Response::HTTP_NOT_FOUND);
        }

        return response()->json([
            'status' => 'success',
            'message' => 'Kết quả tìm kiếm',
            'data' => $search
        ], Response::HTTP_OK);
    }
}
