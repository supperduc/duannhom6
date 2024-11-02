<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <title>Sửa Sản Phẩm Trong Giỏ Hàng</title>
</head>
<body>
    <h1>Sửa Sản Phẩm Trong Giỏ Hàng</h1>

    <form action="{{ url('/cart/update/' . $cartItem->id) }}" method="POST" enctype="multipart/form-data">
        @csrf
        @method('PUT') <!-- Cần có để xác định phương thức PUT -->

        <label for="user_id">User ID:</label>
        <input type="number" name="user_id" value="{{ $cartItem->user_id }}" required><br>

        <label for="product_id">Product ID:</label>
        <input type="number" name="product_id" value="{{ $cartItem->product_id }}" required><br>

        <label for="variant_id">Variant ID:</label>
        <input type="number" name="variant_id" value="{{ $cartItem->variant_id }}"><br>

        <label for="quantity">Quantity:</label>
        <input type="number" name="quantity" value="{{ $cartItem->quantity }}" required><br>

        <label for="price">Price:</label>
        <input type="number" step="0.01" name="price" value="{{ $cartItem->price }}" required><br>

        <button type="submit">Cập Nhật Sản Phẩm</button>
    </form>
</body>
</html>
