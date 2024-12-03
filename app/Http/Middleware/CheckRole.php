<?php

namespace App\Http\Middleware;

use Closure;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Symfony\Component\HttpFoundation\Response;

class CheckRole
{
    /**
     * Handle an incoming request.
     *
     * @param  \Closure(\Illuminate\Http\Request): (\Symfony\Component\HttpFoundation\Response)  $next
     */
    public function handle(Request $request, Closure $next, $role)
    {
        // Kiểm tra xem người dùng đã đăng nhập hay chưa
        $user = Auth::user();
        if (!$user) {
            return response()->json(['message' => 'Bạn cần đăng nhập'], 401);
        }

        // Kiểm tra xem người dùng có quyền này hay không
        if ($role !== 'admin' && $user->role !== 1) {
            return response()->json(['message' => 'Bạn không có quyền truy cập chức năng này'], 403);
        }

        return $next($request);
    }
}
