<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use Illuminate\Auth\Events\Registered;
use Illuminate\Http\Request;
use App\Models\User;
use Carbon\Carbon;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Validator;
use Symfony\Component\HttpFoundation\Response;
use Illuminate\Support\Facades\Hash;
use Illuminate\Support\Facades\Mail;
use Illuminate\Support\Str;
use App\Mail\VerifyEmail;
use Illuminate\Support\Facades\URL;


class AuthController extends Controller
{
    // Chức năng đăng kí tài khoản
    public function register(Request $request)
    {
        // Validate form
        $validate = Validator::make(
            $request->all(),
            [
                'name' => ['min:1', 'max:255'],
                'email' => ['required', 'email',],
                'phone' => ['min:10'],
                'password' => ['required', 'min:4', 'max:255'],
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
                'status' => 'error',
                'message' => 'Email đã tồn tại, vui lòng sử dụng email khác.'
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
            $avatarUser = $data['user_code'] . '_' .  time() . '.' . $image->getClientOriginalExtension();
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
        $user = User::create($data);

        // Tạo url xác minh
        $verificationUrl = URL::temporarySignedRoute(
            'verification.verify',
            now()->addMinutes(60),
            ['id' => $user->id, 'hash' => sha1($user->email)]
        );

        // Gửi email
        Mail::to($user->email)->send(new VerifyEmail($verificationUrl));

        // Trả về phản hồi JSON với đối tượng vừa tạo
        return response()->json([
            'status' => 'success',
            'message' => 'Đăng kí thành công! Vui lòng kiểm tra email để xác thực tài khoản.',
            // Trả về đối tượng, bao gồm cả id
            'data' => [
                'user' => $user,
                'email_verify_at' => $user->email_verify_at,
            ]
        ], Response::HTTP_CREATED);
    }

    // Chức năng đăng nhập tài khoản
    public function login(Request $request)
    {
        // Validate form
        $validator = Validator::make(
            $request->all(),
            [
                'email' => ['required', 'email'],
                'password' => ['required'],
            ],
            [
                'email.required' => 'Vui lòng nhập email',
                'email.email' => 'Email phải có dạng: abc@gmail.com',
                'password.required' => 'Vui lòng nhập mật khẩu'
            ]
        );

        if ($validator->fails()) {
            return response()->json($validator->errors(), 422);
        }

        // Kiểm tra thông tin đăng nhập
        $user = User::where('email', $request->email)->first();

        // Kiểm tra nếu email không tồn tại
        if (!$user) {
            return response()->json([
                'status' => 'error',
                'message' => 'Tài khoản không tồn tại, vui lòng đăng ký',
            ], 404); // 404 Not Found
        }

        // Kiểm tra mật khẩu mới và cũ
        $passwordReset = DB::table('password_reset_tokens')
            ->where('email', $request->email)
            ->latest('created_at')
            ->first();

        // Kiểm tra xem email đã được xác thực chưa
        if (is_null($user->email_verified_at)) {
            return response()->json([
                'status' => 'error',
                'message' => 'Lỗi. Email chưa xác thực',
            ], 403);
        }

        // Kiểm tra nếu mật khẩu mới đã hết hạn
        // if ($passwordReset) {
        //     $expiresAt = Carbon::parse($passwordReset->created_at)->addHour();  // Tồn tại 1h
        //     if (Carbon::now()->greaterThan($expiresAt)) {
        //         return response()->json([
        //             'message' => 'Mật khẩu mới đã hết hạn, vui lòng yêu cầu nhận lại mật khẩu.'
        //         ], 403);
        //     }
        // }

        // Kiểm tra nếu password sai thì báo lỗi
        if (!Hash::check($request->password, $user->password)) {
            return response()->json([
                'status' => 'error',
                'message' => 'Lỗi. Mật khẩu không đúng.',
            ], 401);
        }



        // Kiểm tra nếu tài khoản ở trạng thái deactive thì không cho đăg nhập
        if ($user->status === 'deactive') {
            return response()->json([
                'status' => 'error',
                'message' => 'Tài khoản đã bị vô hiệu hóa, vui lòng liên hệu với quản trị viên để biết thêm chi tiết.',
            ], 403); // 403 Forbidden
        }

        // Phân quyền
        $role = $user->role;
        $roleName = $role === 1 ? 'admin' : ($role === 2 ? 'employee' : 'user');

        // Trả về token cho người dùng, gắn phân quyền nếu là admin và nhân viên
        $token = $user->createToken('authToken', [$roleName])->plainTextToken;

        return response()->json([
            'status' => 'success',
            'message' => 'Đăng nhập thành công',
            'user' => $user,
            'token' => $token
        ], 200);
    }

    // Chức năng quên mật khẩu
    public function forgotPassword(Request $request)
    {
        // Validate email
        $request->validate([
            'email' => "required|email"
        ]);

        // Xóa token cũ nếu có
        DB::table('password_reset_tokens')->where('email', $request->email)->delete();

        // Tạo token mới
        $token = Str::random(60);
        DB::table('password_reset_tokens')->insert([
            'email' => $request->email,
            'token' => Hash::make($token),
            'created_at' => Carbon::now()
        ]);

        // Lấy tên người dùng
        $user = User::where('email', $request->email)->first();

        // Tạo mật khẩu mới ngẫu nhiên có 6 kí tự
        $newPassword = Str::random(6);

        // Gửi email cho người dùng
        Mail::send('emails.reset-password', ['token' => $token, 'password' => $newPassword, 'username' => $user->name], function ($message) use ($request) {
            $message->from('admin@gmail.com', 'Admin');
            $message->to($request->email);
            $message->subject('Mật khẩu mới của bạn');
        });
        // Cập nhật mật khẩu mới vào database và mã hóa nó
        User::where('email', $request->email)->update(['password' => Hash::make($newPassword)]);

        return response()->json(['message' => 'Kiểm tra email của bạn để dùng mật khẩu mới để đăng nhập'], 200);
    }

    // Đặt lại mật khẩu
    public function resetPassword(Request $request)
    {
        $request->validate([
            'old_password' => 'required|string|min:4',
            'email' => 'required|email|exists:users,email',
            'new_password' => 'required|string|min:4',
            'confirm_password' => 'required|same:new_password'
        ]);

        // Kiểm tra người dùng có tồn tại không
        $user = User::where('email', $request->email)->first();

        // Kiểm tra mật khẩu cũ đúng không
        if (!Hash::check($request->old_password, $user->password)) {
            return response()->json([
                'message' => 'Mật khẩu cũ không đúng, vui lòng nhập lại!'
            ], 401);
        }

        // Cập nhật mật khẩu mới vào database và mã hóa nó
        User::where('email', $request->email)->update(['password' => Hash::make($request->new_password)]);

        // Xóa token reset mật khẩu
        DB::table('password_reset_tokens')->where('email', $request->email)->delete();

        return response()->json(['message' => 'Mật khẩu đã được đặt lại thành công'], 200);
    }

    // Chức năng đăng xuất
    public function logout(Request $request)
    {
        $request->user()->currentAccessToken()->delete();

        return response()->json([
            'status' => 'success',
            'message' => 'Đăng xuất thành công'
        ], 200);
    }
}
