<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <title>Giỏ Hàng</title>
</head>
<body>
    <h1>Giỏ Hàng</h1>

    <a href="{{ url('/cart/create') }}">Thêm sản phẩm mới</a>
    
    <table border="1">
        <tr>
            <th>ID</th>
            <th>Sản phẩm</th>
            <th>Biến thể</th>
            <th>Số lượng</th>
            <th>Giá</th>
            <th>Tổng tiền</th>
            <th>Hành động</th>
        </tr>
        @foreach ($cartItems as $item)
            <tr>
                <td>{{ $item->id }}</td>
                <td>{{ $item->product_id }}</td>
                <td>{{ $item->variant_id }}</td>
                <td>{{ $item->quantity }}</td>
                <td>{{ $item->price }}</td>
                <td>{{ $item->total_price }}</td>
                <td>
                    <a href="{{ url('/cart/edit/' . $item->id) }}">Sửa</a> |
                    <form action="{{ url('/cart/delete/' . $item->id) }}" method="POST" style="display:inline;">
                        @csrf
                        @method('DELETE')
                        <button type="submit">Xóa</button>
                    </form>
                </td>
            </tr>
        @endforeach
    </table>
</body>
</html>
