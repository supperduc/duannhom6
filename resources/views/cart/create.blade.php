<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <title>Thêm Sản Phẩm Vào Giỏ Hàng</title>
</head>
<body>
    <h1>Thêm Sản Phẩm Vào Giỏ Hàng</h1>

    <form action="{{ url('/api/cart/add') }}" method="POST" enctype="multipart/form-data">
        @csrf

        <label for="product_id">Product ID:</label>
        <input type="number" name="product_id" required><br>

        <label for="variant_id">Variant ID:</label>
        <input type="number" name="variant_id"><br>

        <label for="quantity">Quantity:</label>
        <input type="number" name="quantity" required><br>

        <label for="price">Price:</label>
        <input type="number" step="0.01" name="price" required><br>

        <button type="submit">Thêm Sản Phẩm</button>
    </form>
</body>
</html>
