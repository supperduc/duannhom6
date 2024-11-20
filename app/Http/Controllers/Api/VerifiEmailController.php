<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use Illuminate\Foundation\Auth\EmailVerificationRequest;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Mail;
use App\Mail\VerifyEmail;
use App\Models\User;
use Illuminate\Support\Facades\URL;

class VerifiEmailController extends Controller
{
    // Hàm xác thực email
    public function verifyEmail($id, $hash)
    {
        $user = User::findOrFail($id);

        // Kiểm tra nếu hash khớp với email
        if (sha1($user->email) !== $hash) {
            return response()->json(['message' => 'Xác thực email không thành công'], 400);
        }

        // Xác thực email
        $user->markEmailAsVerified();

        return response()->json(['message' => 'Email xác thực thành công']);
    }

    // Hàm gửi lại email xác thực nếu ngườid ùng chưa xác thực
    public function sendVerificationEmail(Request $request)
    {
        // Validate email
        $request->validate([
            'email' => 'required|email|exists:users,email',
        ]);

        $user = User::where('email', $request->email)->first();

        // Kiểm tra nếu email đã được xác thực
        if ($user->hasVerifiedEmail()) {
            return response()->json(['message' => 'Email đã được xác thực'], 200);
        }

        // Tạo link xác thực
        $verificationUrl = URL::temporarySignedRoute(
            'verification.verify',
            now()->addMinutes(60),
            ['id' => $user->id, 'hash' => sha1($user->email)]
        );

        // Gửi email
        Mail::to($user->email)->send(new VerifyEmail($verificationUrl));

        return response()->json(['message' => 'Đã gửi email xác thực, vui lòng kiểm tra email của bạn']);
    }
}
