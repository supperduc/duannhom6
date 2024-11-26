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

        // Xác thực email
        $user->markEmailAsVerified();

        // Redirect đến URL mong muốn
        return redirect('http://127.0.0.1:8000/verifysuccess')->with('message', 'Email xác thực thành công');
    }

    // Hàm gửi lại email xác thực nếu người dùng chưa xác thực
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

        // Gửi lại email với flag $resend = true
        Mail::to($user->email)->send(new VerifyEmail($verificationUrl, true));

        return response()->json(['message' => 'Đã gửi email xác thực, vui lòng kiểm tra email của bạn']);
    }
}
