{{-- resources/views/variants/index.blade.php --}}
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Danh sách biến thể</title>
    <link rel="stylesheet" href="https://stackpath.bootstrapcdn.com/bootstrap/4.5.2/css/bootstrap.min.css">
</head>
<body>
    <div class="container mt-5">
        <h1>Danh sách biến thể</h1>
        <a href="{{ route('variants.create') }}" class="btn btn-primary mb-3">Thêm biến thể mới</a>

        @if(session('success'))
            <div class="alert alert-success">{{ session('success') }}</div>
        @endif

        <table class="table">
            <thead>
                <tr>
                    <th>ID</th>
                    <th>Hình ảnh</th>
                    <th>Giá bán</th>
                    <th>Số lượng</th>
                    <th>Tồn kho</th>
                    <th>Màu sắc</th>
                    <th>Kích cỡ</th>
                    <th>Hành động</th>
                </tr>
            </thead>
            <tbody>
                @foreach($variants as $variant)
                    <tr>
                        <td>{{ $variant->id }}</td>
                        <td><img src="{{ asset('storage/' . $variant->image) }}" width="50" alt="lỗi ko tìm đc"></td>
                        <td>{{ $variant->sale_price }}</td>
                        <td>{{ $variant->quantity }}</td>
                        <td>{{ $variant->stock }}</td>
                        <td>{{ $variant->color }}</td>
                        <td>{{ $variant->sizes }}</td>
                        <td>
                            <a href="{{ route('variants.edit', $variant->id) }}" class="btn btn-warning btn-sm">Sửa</a>
                            <form action="{{ route('variants.destroy', $variant->id) }}" method="POST" style="display:inline-block;">
                                @csrf
                                @method('DELETE')
                                <button type="submit" class="btn btn-danger btn-sm">Xóa</button>
                            </form>
                        </td>
                    </tr>
                @endforeach
            </tbody>
        </table>
    </div>
</body>
</html>
