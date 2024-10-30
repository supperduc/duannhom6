<!-- resources/views/orders/show.blade.php -->

<!DOCTYPE html>
<html lang="en">

<head>
    <meta charset="UTF-8">
    <title>Chi Tiết Đơn Hàng</title>
</head>

<body>
    <h1>Chi Tiết Đơn Hàng {{ $order->order_code }}</h1>

    <p><strong>ID:</strong> {{ $order->id }}</p>
    <p><strong>Trạng Thái:</strong> {{ $order->status }}</p>
    @if (session('success'))
        <p style="color: green;">{{ session('success') }}</p>
    @endif
    <!-- Thêm nút Sửa Trạng Thái -->
    <a href="{{ route('orders.editStatus', $order->id) }}" class="btn btn-primary">Sửa Trạng Thái</a>
    <p><strong>Phương Thức Thanh Toán:</strong> {{ $order->payment_method }}</p>
    <p><strong>Tên Khách Hàng:</strong> {{ $order->name }}</p>
    <p><strong>Email:</strong> {{ $order->email }}</p>
    <p><strong>Số Điện Thoại:</strong> {{ $order->phone }}</p>
    <p><strong>Địa Chỉ:</strong> {{ $order->address }}</p>
    <p><strong>ID Người Dùng:</strong> {{ $order->user_id }}</p>
    <p><strong>Ngày Đặt:</strong> {{ $order->date }}</p>
    <p><strong>ID Giảm Giá:</strong> {{ $order->discount_id }}</p>

    <h2>Chi Tiết Sản Phẩm</h2>
    <table border="1">
        <thead>
            <tr>
                <th>ID</th>
                <th>Tổng Giá</th>
                <th>Số Lượng</th>
                <th>Giá</th>
                <th>Kích Thước</th>
                <th>Màu Sắc</th>
                <th>ID Sản Phẩm</th>
                <th>ID Đơn Hàng</th>
            </tr>
        </thead>
        <tbody>
            @foreach ($order->items as $item)
                <tr>
                    <td>{{ $item->id }}</td>
                    <td>{{ $item->total_price }}</td>
                    <td>{{ $item->quantity }}</td>
                    <td>{{ $item->price }}</td>
                    <td>{{ $item->size }}</td>
                    <td>{{ $item->color }}</td>
                    <td>{{ $item->product_id }}</td>
                    <td>{{ $item->order_id }}</td>
                </tr>
            @endforeach
        </tbody>
    </table>

    <a href="{{ route('orders.index') }}" class="btn btn-secondary">Quay Lại Danh Sách Đơn Hàng</a>
</body>

</html>
