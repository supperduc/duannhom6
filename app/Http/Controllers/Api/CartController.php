<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Cart;
use App\Models\Product;
use App\Models\VariantProduct;
use Illuminate\Http\Request;
use Symfony\Component\HttpFoundation\Response;

class CartController extends Controller
{
    public function getUserCart($user_id)
    {
        // Lấy giỏ hàng của người dùng và các sản phẩm liên quan
        $cartItems = Cart::with('product')->where('user_id', $user_id)->get();

        $hasNotification = false; // Biến kiểm tra có thông báo hay không

        // Chuyển đổi các mục giỏ hàng thành mảng và kiểm tra điều kiện
        $response = $cartItems->map(function ($item) use (&$hasNotification) {
            $data = $item->toArray(); // Chuyển đối tượng thành mảng

            // Kiểm tra trạng thái sản phẩm
            if ($item->product && $item->product->status === 'deactive') {
                $data['notification'] = 'Dừng hoạt động.';
                $hasNotification = true; // Đánh dấu có thông báo
            }

            // Kiểm tra tồn kho của sản phẩm trong bảng variant_products
            $variant = VariantProduct::where('product_id', $item->product_id)
                ->where('color', $item->color)
                ->where('size', $item->size)
                ->first();

            // Nếu có biến thể và số lượng lớn hơn tồn kho
            if ($variant) {
                if ($item->quantity > $variant->stock) {
                    $data['notification'] = 'Hết hàng';
                    $hasNotification = true; // Đánh dấu có thông báo
                }
            }

            return $data;
        });

        // Thêm thông báo chung nếu có bất kỳ thông báo nào trong giỏ hàng
        $generalNotification = $hasNotification
            ? 'Trong giỏ hàng có sản phẩm dừng hoạt động hoặc đã hết hàng.'
            : null;

        // Trả về phản hồi dưới dạng JSON
        return response()->json([
            'cart' => $response,
            'general_notification' => $generalNotification,
            'status' => 'success',
            'message' => 'Dữ liệu giỏ hàng đã được lấy thành công.'
        ], 200);
    }



    /**
     * Thêm sản phẩm vào giỏ hàng.
     */
    public function add(Request $request)
    {
        // Kiểm tra dữ liệu đầu vào
        $validatedData = $request->validate([
            'user_id' => 'required|integer',
            'product_id' => 'required|integer',
            'color' => 'required|string',
            'size' => 'required|integer',
            'quantity' => 'required|integer',
            'price' => 'required|numeric',
        ]);

        // Kiểm tra trạng thái sản phẩm trong bảng products
        $product = Product::find($validatedData['product_id']);
        if (!$product) {
            return response()->json(['error' => 'Sản phẩm không tồn tại.'], 400);
        }
        if ($product->status === 'deactive') {
            return response()->json(['error' => 'Sản phẩm đã dừng hoạt động.'], 400);
        }

        // Lấy thông tin biến thể dựa trên product_id, color và size
        $variant = VariantProduct::where('product_id', $validatedData['product_id'])
            ->where('color', $validatedData['color'])
            ->where('size', $validatedData['size'])
            ->first();

        // Kiểm tra xem biến thể có tồn tại không và có đủ hàng không
        if (!$variant || $variant->stock < $validatedData['quantity']) {
            return response()->json(['error' => 'Sản phẩm không đủ hàng trong kho.'], 400);
        }

        // Kiểm tra xem sản phẩm với color và size đã tồn tại trong giỏ hàng của người dùng chưa
        $cartItem = Cart::where('user_id', $validatedData['user_id'])
            ->where('product_id', $validatedData['product_id'])
            ->where('color', $validatedData['color'])
            ->where('size', $validatedData['size'])
            ->first();

        if ($cartItem) {
            // Nếu đã có, kiểm tra số lượng mới có vượt quá tồn kho không
            if ($cartItem->quantity + $validatedData['quantity'] > $variant->stock) {
                return response()->json(['error' => 'Sản phẩm không đủ hàng trong kho.'], 400);
            }

            // Nếu không vượt quá, tăng số lượng và tính lại tổng giá
            $cartItem->quantity += $validatedData['quantity'];
            $cartItem->total_price = $cartItem->quantity * $cartItem->price;
            $cartItem->save();
        } else {
            // Nếu chưa có, kiểm tra số lượng có vượt quá tồn kho không
            if ($validatedData['quantity'] > $variant->stock) {
                return response()->json(['error' => 'Sản phẩm không đủ hàng trong kho.'], 400);
            }

            // Nếu không vượt quá, tính tổng giá và tạo bản ghi mới
            $validatedData['total_price'] = $validatedData['quantity'] * $validatedData['price'];
            $cartItem = Cart::create($validatedData);
        }

        $cartItems = Cart::with('product')->where('user_id', $validatedData['user_id'])->get();
        $response = $cartItems->map(function ($item) use (&$hasNotification) {
            $data = $item->toArray(); // Chuyển đối tượng thành mảng

            // Kiểm tra trạng thái sản phẩm
            if ($item->product && $item->product->status === 'deactive') {
                $data['notification'] = 'Dừng hoạt động.';
                $hasNotification = true; // Đánh dấu có thông báo
            }

            // Kiểm tra tồn kho của sản phẩm trong bảng variant_products
            $variant = VariantProduct::where('product_id', $item->product_id)
                ->where('color', $item->color)
                ->where('size', $item->size)
                ->first();

            // Nếu có biến thể và số lượng lớn hơn tồn kho
            if ($variant) {
                if ($item->quantity > $variant->stock) {
                    $data['notification'] = 'Hết hàng';
                    $hasNotification = true; // Đánh dấu có thông báo
                }
            }

            return $data;
        });


        return response()->json($response, 200);
    }

    /**
     * Cập nhật sản phẩm trong giỏ hàng.
     */
    public function update(Request $request, $id)
    {
        // Tìm mục giỏ hàng
        $cartItem = Cart::findOrFail($id);

        // Xác thực dữ liệu đầu vào
        $validatedData = $request->validate([
            'user_id' => 'required|integer',
            'product_id' => 'required|integer',
            'color' => 'nullable|string',
            'size' => 'nullable|integer',
            'quantity' => 'required|integer',
            'price' => 'required|numeric',
        ]);

        // Kiểm tra trạng thái sản phẩm trong bảng products
        $product = Product::find($validatedData['product_id']);
        if (!$product) {
            return response()->json(['error' => 'Sản phẩm không tồn tại.'], 400);
        }
        if ($product->status === 'deactive') {
            return response()->json(['error' => 'Sản phẩm đã dừng hoạt động.'], 400);
        }

        // Tính toán lại tổng giá
        $validatedData['total_price'] = $validatedData['quantity'] * $validatedData['price'];

        // Cập nhật thông tin mục giỏ hàng
        $cartItem->update($validatedData);

        // Lấy lại danh sách giỏ hàng đã cập nhật với thông tin sản phẩm liên quan
        $cartItems = Cart::with('product')->where('user_id', $validatedData['user_id'])->get();
        $response = $cartItems->map(function ($item) use (&$hasNotification) {
            $data = $item->toArray(); // Chuyển đối tượng thành mảng

            // Kiểm tra trạng thái sản phẩm
            if ($item->product && $item->product->status === 'deactive') {
                $data['notification'] = 'Dừng hoạt động.';
                $hasNotification = true; // Đánh dấu có thông báo
            }

            // Kiểm tra tồn kho của sản phẩm trong bảng variant_products
            $variant = VariantProduct::where('product_id', $item->product_id)
                ->where('color', $item->color)
                ->where('size', $item->size)
                ->first();

            // Nếu có biến thể và số lượng lớn hơn tồn kho
            if ($variant) {
                if ($item->quantity > $variant->stock) {
                    $data['notification'] = 'Hết hàng';
                    $hasNotification = true; // Đánh dấu có thông báo
                }
            }

            return $data;
        });
        return response()->json($response, Response::HTTP_OK);
    }


    public function deleteUserCart($user_id)
    {
        Cart::where('user_id', $user_id)->delete(); // Giả sử bạn có model là Cart

        return response()->json("Success", 200);
    }

    /**
     * Xóa sản phẩm trong giỏ hàng theo ID.
     */
    public function delete($id)
    {
        // Tìm sản phẩm trong giỏ hàng theo ID
        $cartItem = Cart::findOrFail($id);

        // Xóa sản phẩm
        $cartItem->delete();

        // Trả về phản hồi thành công
        return response()->json(['message' => 'Sản phẩm đã được xóa khỏi giỏ hàng.'], 200);
    }
}
