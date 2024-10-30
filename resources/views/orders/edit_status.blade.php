<!-- resources/views/orders/edit_status.blade.php -->

<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <title>Sửa Trạng Thái Đơn Hàng</title>
</head>
<body>
    <h1>Sửa Trạng Thái Đơn Hàng {{ $order->order_code }}</h1>

    <!-- Hiển thị form để sửa trạng thái -->
    <form action="{{ route('orders.updateStatus', $order->id) }}" method="POST">
        @csrf
        <label for="status">Trạng Thái:</label>
        <select name="status" id="status">
            <option value="cxn" {{ $order->status == 'cxn' ? 'selected' : '' }}>Đang xử lý</option>
            <option value="clh" {{ $order->status == 'clh' ? 'selected' : '' }}>Đã giao hàng</option>
            <option value="dgh" {{ $order->status == 'dgh' ? 'selected' : '' }}>Hoàn thành</option>
            <option value="ghtc" {{ $order->status == 'ghtc' ? 'selected' : '' }}>Hoàn thành</option>
            <option value="dh" {{ $order->status == 'dh' ? 'selected' : '' }}>Đã hủy</option>
        </select>
        
        <button type="submit">Cập Nhật</button>
    </form>

    <a href="{{ route('orders.show', $order->id) }}" class="btn btn-secondary">Quay Lại Chi Tiết Đơn Hàng</a>
</body>
</html>
