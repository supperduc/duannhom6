<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\User;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\Storage;
use Illuminate\Support\Facades\Validator;
use Symfony\Component\HttpFoundation\Response;
use Illuminate\Support\Str;

class UserController extends Controller
{

    public function index(Request $request)
    {
        // Kiểm tra quyền admin
        if (auth()->user()->role !== 'admin') {
            return response()->json([
                'status' => 'error',
                'message' => 'Bạn không có quyền truy cập chức năng này',
            ], 403); // Forbidden
        }

        $key = $request->input('key');        // Lấy từ khóa tìm kiếm
        $status = $request->input('status');  // Lấy trạng thái tìm kiếm
        $role = $request->input('role');      // Lấy vai trò tìm kiếm

        // Loại bỏ admin khỏi truy vấn
        $query = User::where('role', '!=', 'admin'); // Chỉ tìm kiếm người dùng không phải admin

        // Tạo thông báo tìm kiếm
        $message = "Kết quả tìm kiếm ";

        // Tìm kiếm theo từ khóa
        if ($key) {
            $query->where(function ($q) use ($key) {
                $q->where('name', 'LIKE', "%{$key}%")
                    ->orWhere('email', 'LIKE', "%{$key}%")
                    ->orWhere('phone', 'LIKE', "%{$key}%")
                    ->orWhere('address', 'LIKE', "%{$key}%");
            });
            $message .= "với từ khóa '{$key}' ";
        }

        // Lọc theo trạng thái
        if ($status) {
            $query->where('status', $status);
            $message .= "với trạng thái '{$status}' ";
        }

        // Lọc theo vai trò
        if ($role) {
            $query->where('role', $role);
            $message .= "với vai trò '{$role}' ";
        }

        // Thực hiện truy vấn và lấy kết quả
        $search = $query->get();

        // Trả về kết quả tìm kiếm
        return response()->json($search, Response::HTTP_OK);
    }

    public function store(Request $request)
    {
        $validate = Validator::make(
            $request->all(),
            [
                'name' => ['min:1', 'max:255'],
                'email' => ['required', 'email'],
                'phone' => ['min:10'],
                'password' => ['required', 'min:4', 'max:255'],
                'role' => ['in:admin,employee,user']
            ],
            [
                'name.min' => 'Tên người dùng phải có ít nhất 1 ký tự',
                'name.max' => 'Tên người dùng không quá 255 ký tự',
                'email.required' => 'Email không được để trống',
                'email.email' => 'Email không đúng định dạng "VD: abc@gmail.com"',
                'phone.min' => 'Số điện thoại ít nhất là 10 số',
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

        // Kiểm tra xem email đã tồn tại chưa
        if (User::where('email', $request->email)->exists()) {
            return response()->json([
                'status' => false,
                'message' => 'Email đã tồn tại'
            ], Response::HTTP_CONFLICT); // 409 Conflict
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
            $avatarUser  = $data['user_code'] . '_' .  $data['name'] . '_' . time() . '.' . $image->getClientOriginalExtension();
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
        User::create($data);

        // Trả về phản hồi JSON với đối tượng vừa tạo
        return response()->json('', 200);
    }


    public function show($id)
    {
        try {
            $user = User::query()->find($id);
            if ($user) {
                return response()->json($user);
            }
            return response()->json([
                'message' => "Không tìm thấy bản ghi tương ứng"
            ], 404);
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
                'password' => ['min:4', 'max:255'],
                'status' => ['in:active,deactive'],
                'role' => ['in:admin,employee,user']
            ],
            [
                'name.min' => 'Tên người dùng phải có ít nhất 1 ký tự',
                'name.max' => 'Tên người dùng không quá 255 ký tự',
                'email.email' => 'Email không đúng định dạng',
                'phone.min' => 'Số điện thoại ít nhất là 10 số',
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

        // Không được sửa tài khoản admin
        if ($user->role == 'admin') {
            return response()->json([
                'status' => false,
                'message' => 'Không thể sửa tài khoản admin'
            ], 403);
        }

        $data = $request->except('image');

        // Chức năng xóa ảnh trong update khi người dùng muốn để ảnh trống
        if (!$request->has('image')) {
            if ($user->image) {
                // Xóa ảnh cũ
                Storage::disk('public')->delete($user->image);
                $data['image'] = null;  // Đặt ảnh về null
            }
        }

        // Gọi tới trường user_code và name trong bảng users
        $user_code = $user->user_code;
        $data['user_code'] = $user_code;

        if (!isset($data['name'])) {
            $data['name'] = $user->name;  // Nếu name không được truyền vào, lấy tên của người dùng hiện tại
        }

        if ($request->hasFile('image')) {
            // Lấy tệp ảnh
            $image = $request->file('image');
            // Đổi tên ảnh dựa vào name và user_code
            $avatarUser = $data['user_code'] . '_' .  $data['name'] . '_' . time() . '.' . $image->getClientOriginalExtension();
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

        return response()->json('', 200);
    }

    public function destroy($id)
    {
        $user = User::find($id);

        // Không cho phép xóa tài khoản có role là admin
        if ($user->role == 'admin') {
            return response()->json([
                'status' => false,
                'message' => 'Không thể xóa tài khoản admin'
            ], 403);
        }

        if ($user) {
            try {
                $user->delete();
                return response()->json('', 200);
            } catch (\Exception $e) {
                return response()->json([
                    'status' => false,
                    'message' => 'Có lỗi xảy ra khi xóa bản ghi: ' . $e->getMessage()
                ], Response::HTTP_INTERNAL_SERVER_ERROR);
            }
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
}
