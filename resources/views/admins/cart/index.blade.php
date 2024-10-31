<!DOCTYPE html>
<html lang="vi">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Giỏ hàng của bạn</title>
</head>
<body>
    <div class="container">
        <h1>Giỏ hàng của bạn</h1>

        @if($cartItems->isEmpty())
            <p>Giỏ hàng của bạn hiện đang trống.</p>
        @else
            <table border="1" cellpadding="10" cellspacing="0">
                <thead>
                    <tr>
                        <th>Sản phẩm</th>
                        <th>Biến thể</th>
                        <th>Số lượng</th>
                        <th>Giá (VNĐ)</th>
                        <th>Tổng giá (VNĐ)</th>
                        <th>Hành động</th>
                    </tr>
                </thead>
                <tbody>
                    @foreach($cartItems as $item)
                        <tr>
                            <td>{{ $item->product->name ?? 'Sản phẩm không tồn tại' }}</td>
                            <td>{{ $item->variant->name ?? 'Không có biến thể' }}</td>
                            <td>{{ $item->quantity }}</td>
                            <td>{{ number_format($item->price, 0, ',', '.') }}</td>
                            <td>{{ number_format($item->total_price, 0, ',', '.') }}</td>
                            <td>
                                <!-- Nút xóa sản phẩm -->
                                <form action="{{ route('carts.remove', $item->id) }}" method="POST">
                                    @csrf
                                    @method('DELETE')
                                    <button type="submit">Xóa</button>
                                </form>
                            </td>
                        </tr>
                    @endforeach
                </tbody>
            </table>
        @endif
    </div>
</body>
</html>
