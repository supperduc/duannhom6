<?php

namespace App\Http\Controllers;

use App\Http\Controllers\Api\OrderController;
use App\Http\Controllers\Controller;
use App\Models\Cart;
use App\Models\Product;
use App\Models\OrderItem;
use App\Models\VariantProduct;

use Illuminate\Http\Request;

class PaymentController extends Controller
{
    protected function generateRandomProductCode()
    {
        $characters = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';
        $charactersLength = strlen($characters);
        $randomString = 'ORD-';
        for ($i = 0; $i < 3; $i++) {
            $randomString .= $characters[rand(0, $charactersLength - 1)];
        }
        return $randomString;
    }

    public function vnpay_payment(Request $request)
    {
        $cartItems = Cart::where('user_id', $request->user_id)->get();

        if ($cartItems->isEmpty()) {
            return response()->json(['error' => 'Giỏ hàng trống'], 400);
        }
        foreach ($cartItems as $cartItem) {
            // Kiểm tra trạng thái của sản phẩm
            $product = Product::find($cartItem->product_id);
            if (!$product || $product->status == 'deactive') {
                return response()->json([
                    'error' => 'Trong hóa đơn có sản phẩm ngừng hoạt động',
                    'product_id' => $cartItem->product_id,
                ], 400);
            }

            // Tìm sản phẩm trong bảng variant_products
            $variant = VariantProduct::where('product_id', $cartItem->product_id)
                ->where('color', $cartItem->color)
                ->where('size', $cartItem->size)
                ->lockForUpdate() // Khóa bản ghi để tránh race condition
                ->first();

            if (!$variant) {
                return response()->json([
                    'error' => 'Không tìm thấy biển thể sản phẩm trong kho',
                    'product_id' => $cartItem->product_id,
                ], 404);
            }

            // Kiểm tra tồn kho
            if ($variant->stock < $cartItem->quantity) {
                return response()->json([
                    'error' => 'Sản phẩm không đủ hàng tồn kho',
                    'product_id' => $cartItem->product_id,
                    'available_stock' => $variant->stock,
                ], 400);
            }


        }
        $address_id = $request->input('address_id');
        $payment_method = $request->input('payment_method');
        $price = $request->input('order_price');
        $shipping = $request->input('shipping');
        $discount = $request->input('discount');
        $discountCode = $request->input('discountCode');
        $vnp_Url = "https://sandbox.vnpayment.vn/paymentv2/vpcpay.html";
        $vnp_Returnurl = "http://127.0.0.1:8000/checkout?isSuccess=" . urlencode('done') .
            "&address_id=" . urlencode($address_id) .
            "&payment_method=" . urlencode($payment_method) .
            "&order_price=" . urlencode($price) .
            "&shipping=" . urlencode($shipping) .
            "&discount=" . urlencode($discount) .
            "&discountCode=" . urlencode($discountCode);
        $vnp_TmnCode = "CTTSFJPK"; //Mã website tại VNPAY 
        $vnp_HashSecret = "L10CKFWNNLYA00ZO34VE3HOTY9CG8SLL"; //Chuỗi bí mật

        $vnp_TxnRef = 'ORD-' . strtoupper(uniqid()); //Mã đơn hàng. Trong thực tế Merchant cần insert đơn hàng vào DB và gửi mã này sang vnpay
        $vnp_OrderInfo = "thanh toan hoa don";
        $vnp_OrderType = "Ban Giay";
        $vnp_Amount = $request->input('order_price') * 100;
        $vnp_Locale = "VN";
        $vnp_BankCode = "NCB";
        $vnp_IpAddr = $_SERVER['REMOTE_ADDR'];

        $inputData = array(
            "vnp_Version" => "2.1.0",
            "vnp_TmnCode" => $vnp_TmnCode,
            "vnp_Amount" => $vnp_Amount,
            "vnp_Command" => "pay",
            "vnp_CreateDate" => date('YmdHis'),
            "vnp_CurrCode" => "VND",
            "vnp_IpAddr" => $vnp_IpAddr,
            "vnp_Locale" => $vnp_Locale,
            "vnp_OrderInfo" => $vnp_OrderInfo,
            "vnp_OrderType" => $vnp_OrderType,
            "vnp_ReturnUrl" => $vnp_Returnurl,
            "vnp_TxnRef" => $vnp_TxnRef,
        );

        if (isset($vnp_BankCode) && $vnp_BankCode != "") {
            $inputData['vnp_BankCode'] = $vnp_BankCode;
        }
        if (isset($vnp_Bill_State) && $vnp_Bill_State != "") {
            $inputData['vnp_Bill_State'] = $vnp_Bill_State;
        }

        //var_dump($inputData);
        ksort($inputData);
        $query = "";
        $i = 0;
        $hashdata = "";
        foreach ($inputData as $key => $value) {
            if ($i == 1) {
                $hashdata .= '&' . urlencode($key) . "=" . urlencode($value);
            } else {
                $hashdata .= urlencode($key) . "=" . urlencode($value);
                $i = 1;
            }
            $query .= urlencode($key) . "=" . urlencode($value) . '&';
        }

        $vnp_Url = $vnp_Url . "?" . $query;

        if (isset($vnp_HashSecret)) {
            $vnpSecureHash =   hash_hmac('sha512', $hashdata, $vnp_HashSecret); //  
            $vnp_Url .= 'vnp_SecureHash=' . $vnpSecureHash;
        }

        $returnData = array(
            'code' => '00',
            'message' => 'success',
            'data' => $vnp_Url
        );
        if (isset($_POST['redirect'])) {
            header('Location: ' . $vnp_Url);
            die();
        } else {
            echo json_encode($returnData);
        }
    }
}
