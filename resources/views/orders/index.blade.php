<!-- resources/views/orders/index.blade.php -->

<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <title>Danh sách Đơn Hàng</title>
</head>
<body>
    <h1>Danh sách Đơn Hàng</h1>
    <table border="1">
        <thead>
            <tr>
                <th>ID</th>
                <th>Mã Đơn Hàng</th>
                <th>Trạng Thái</th>
                <th>Phương Thức Thanh Toán</th>
                <th>Tên</th>
                <th>Email</th>
                <th>Số Điện Thoại</th>
                <th>Địa Chỉ</th>
                <th>ID Người Dùng</th>
                <th>Ngày Đặt</th>
                <th>ID Giảm Giá</th>
                <th>Hành Động</th>
            </tr>
        </thead>
        <tbody>
            @foreach($orders as $order)
            <tr>
                <td>{{ $order->id }}</td>
                <td>{{ $order->order_code }}</td>
                <td>{{ $order->status }}</td>
                <td>{{ $order->payment_method }}</td>
                <td>{{ $order->name }}</td>
                <td>{{ $order->email }}</td>
                <td>{{ $order->phone }}</td>
                <td>{{ $order->address }}</td>
                <td>{{ $order->user_id }}</td>
                <td>{{ $order->date }}</td>
                <td>{{ $order->discount_id }}</td>
                <td>
                    <a href="{{ route('orders.show', $order->id) }}" class="btn btn-primary">Chi Tiết Đơn Hàng</a>
                </td>
            </tr>
            @endforeach
        </tbody>
    </table>
</body>
</html>
