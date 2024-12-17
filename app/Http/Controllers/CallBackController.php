<?php

namespace App\Http\Controllers;

use App\Http\Controllers\Api\OrderController;
use App\Http\Controllers\Controller;
use App\Models\Cart;
use App\Models\Product;
use App\Models\OrderItem;
use App\Models\VariantProduct;

use Illuminate\Http\Request;

class CallBackController extends Controller
{
    public function vnpay_callback(Request $request)
    {
        $vnp_HashSecret = "L10CKFWNNLYA00ZO34VE3HOTY9CG8SLL"; // Chuỗi bí mật

        $inputData = $request->all();
        $vnp_SecureHash = $inputData['vnp_SecureHash'];
        unset($inputData['vnp_SecureHash']);
        ksort($inputData);

        $hashData = "";
        foreach ($inputData as $key => $value) {
            $hashData .= urlencode($key) . '=' . urlencode($value) . '&';
        }
        $hashData = rtrim($hashData, '&');

        $secureHash = hash_hmac('sha512', $hashData, $vnp_HashSecret);

        if ($secureHash === $vnp_SecureHash) {
            if ($inputData['vnp_ResponseCode'] == '00') {
                // Giao dịch thành công
                // Cập nhật trạng thái đơn hàng ở đây
                return redirect('/checkout?isSuccess=true');
            } else {
                // Giao dịch thất bại
                // Xử lý logic thất bại ở đây
                return redirect('/checkout?isSuccess=false');
            }
        } else {
            // Hash không khớp, có thể là giả mạo
            return redirect('/checkout?isSuccess=false');
        }
    }


}
