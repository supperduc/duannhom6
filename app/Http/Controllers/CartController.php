<?php

namespace App\Http\Controllers;

use App\Models\Cart;
use Illuminate\Http\Request;

class CartController extends Controller
{
    /**
     * Hiển thị danh sách sản phẩm trong giỏ hàng với tùy chọn tìm kiếm theo tên người dùng.
     */
    public function index(Request $request)
    {
        $query = Cart::query();

        // Kiểm tra nếu có tham số 'user_name' trong yêu cầu
        if ($request->has('user_name')) {
            $userName = $request->input('user_name');

            // Tìm người dùng theo tên và lấy tất cả các giỏ hàng của người dùng đó
            $query->whereHas('user', function($query) use ($userName) {
                $query->where('name', 'LIKE', '%' . $userName . '%');
            });
        }

        $cartItems = $query->get();

        return view('cart.index', compact('cartItems'));
    }

    /**
     * Lấy giỏ hàng của một người dùng cụ thể theo user_id.
     */
    public function getCartByUserId($userId)
    {
        // Lấy tất cả các sản phẩm trong giỏ hàng của người dùng dựa trên user_id
        $cartItems = Cart::where('user_id', $userId)->get();

        // Kiểm tra nếu giỏ hàng rỗng
        if ($cartItems->isEmpty()) {
            return redirect('/cart')->with('error', 'Giỏ hàng của người dùng này trống');
        }

        return view('cart.index', compact('cartItems'));
    }

    /**
     * Hiển thị form thêm sản phẩm vào giỏ hàng.
     */
    public function create()
    {
        return view('cart.create');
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
            'variant_id' => 'nullable|integer',
            'quantity' => 'required|integer',
            'price' => 'required|numeric',
        ]);

        // Kiểm tra xem sản phẩm đã tồn tại trong giỏ hàng của người dùng chưa
        $cartItem = Cart::where('user_id', $validatedData['user_id'])
                        ->where('product_id', $validatedData['product_id'])
                        ->where('variant_id', $validatedData['variant_id'])
                        ->first();

        if ($cartItem) {
            // Nếu đã có, tăng số lượng và tính lại tổng giá
            $cartItem->quantity += $validatedData['quantity'];
            $cartItem->total_price = $cartItem->quantity * $cartItem->price;
            $cartItem->save();
        } else {
            // Nếu chưa có, tính tổng giá và tạo bản ghi mới
            $validatedData['total_price'] = $validatedData['quantity'] * $validatedData['price'];
            $cartItem = Cart::create($validatedData);
        }

        return redirect('/cart')->with('success', 'Đã thêm sản phẩm vào giỏ hàng thành công');
    }

    /**
     * Hiển thị form sửa sản phẩm trong giỏ hàng.
     */
    public function edit($id)
    {
        $cartItem = Cart::findOrFail($id);
        return view('cart.edit', compact('cartItem'));
    }

    /**
     * Cập nhật sản phẩm trong giỏ hàng.
     */
    public function update(Request $request, $id)
    {
        $cartItem = Cart::findOrFail($id);

        $validatedData = $request->validate([
            'user_id' => 'required|integer',
            'product_id' => 'required|integer',
            'variant_id' => 'nullable|integer',
            'quantity' => 'required|integer',
            'price' => 'required|numeric',
        ]);

        $validatedData['total_price'] = $validatedData['quantity'] * $validatedData['price'];

        $cartItem->update($validatedData);

        return redirect('/cart')->with('success', 'Cập nhật sản phẩm trong giỏ hàng thành công');
    }

    /**
     * Xóa sản phẩm khỏi giỏ hàng.
     */
    public function delete($id)
    {
        $cartItem = Cart::findOrFail($id);
        $cartItem->delete();

        return redirect('/cart')->with('success', 'Đã xóa sản phẩm khỏi giỏ hàng thành công');
    }
}
