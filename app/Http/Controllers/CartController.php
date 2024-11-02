<?php

namespace App\Http\Controllers;

use App\Models\Cart;
use Illuminate\Http\Request;

class CartController extends Controller
{
    /**
     * Hiển thị danh sách sản phẩm trong giỏ hàng.
     */
    public function index()
    {
        $cartItems = Cart::all(); // Lấy tất cả sản phẩm trong giỏ hàng
        return view('cart.index', compact('cartItems')); // Trả về view giỏ hàng
    }

    /**
     * Hiển thị form thêm sản phẩm vào giỏ hàng.
     */
    public function create()
    {
        return view('cart.create'); // Trả về view thêm sản phẩm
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

        // Tính tổng tiền dựa trên số lượng và giá
        $validatedData['total_price'] = $validatedData['quantity'] * $validatedData['price'];

        // Tạo sản phẩm mới trong giỏ hàng
        $cartItem = Cart::create($validatedData);

        // Chuyển hướng về trang giỏ hàng với thông báo thành công
        return redirect('/cart')->with('success', 'Đã thêm sản phẩm vào giỏ hàng thành công');
    }

    /**
     * Hiển thị form sửa sản phẩm trong giỏ hàng.
     */
    public function edit($id)
    {
        $cartItem = Cart::findOrFail($id); // Tìm sản phẩm trong giỏ hàng theo ID
        return view('cart.edit', compact('cartItem')); // Trả về view sửa sản phẩm
    }

    /**
     * Cập nhật sản phẩm trong giỏ hàng.
     */
    public function update(Request $request, $id)
    {
        // Tìm sản phẩm trong giỏ hàng theo ID
        $cartItem = Cart::findOrFail($id);

        // Kiểm tra dữ liệu đầu vào
        $validatedData = $request->validate([
            'user_id' => 'required|integer',
            'product_id' => 'required|integer',
            'variant_id' => 'nullable|integer',
            'quantity' => 'required|integer',
            'price' => 'required|numeric',
        ]);

        // Cập nhật tổng tiền dựa trên số lượng và giá mới
        $validatedData['total_price'] = $validatedData['quantity'] * $validatedData['price'];

        // Cập nhật sản phẩm trong giỏ hàng
        $cartItem->update($validatedData);

        // Chuyển hướng về trang giỏ hàng với thông báo thành công
        return redirect('/cart')->with('success', 'Cập nhật sản phẩm trong giỏ hàng thành công');
    }

    /**
     * Xóa sản phẩm khỏi giỏ hàng.
     */
    public function delete($id)
    {
        // Tìm sản phẩm trong giỏ hàng theo ID
        $cartItem = Cart::findOrFail($id);

        // Xóa sản phẩm khỏi giỏ hàng
        $cartItem->delete();

        // Chuyển hướng về trang giỏ hàng với thông báo thành công
        return redirect('/cart')->with('success', 'Đã xóa sản phẩm khỏi giỏ hàng thành công');
    }
}
