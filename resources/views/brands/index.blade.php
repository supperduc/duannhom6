<!DOCTYPE html>
<html>
<head>
    <title>Danh Sách Thương Hiệu</title>
</head>
<body>

    <h1>Danh Sách Thương Hiệu</h1>

    @if (session('success'))
        <p>{{ session('success') }}</p>
    @endif

    <!-- Nút thêm thương hiệu mới -->
    <a href="{{ route('brands.create') }}" style="display: inline-block; margin-bottom: 10px; padding: 8px 12px; background-color: #4CAF50; color: white; text-decoration: none; border-radius: 4px;">
        Thêm Thương Hiệu Mới
    </a>

    <table border="1">
        <thead>
            <tr>
                <th>Tên Thương Hiệu</th>
                <th>Ảnh</th>
                <th>Hành Động</th>
            </tr>
        </thead>
        <tbody>
            @foreach ($brands as $brand)
            <tr>
                <td>{{ $brand->name }}</td>
                <td>
                    <img src="{{ asset('images/' . $brand->image) }}" alt="{{ $brand->name }}" width="100">
                </td>
                <td>
                    <a href="{{ route('brands.edit', $brand->id) }}">Sửa</a>
                    <form action="{{ route('brands.destroy', $brand->id) }}" method="POST" style="display: inline;">
                        @csrf
                        @method('DELETE')
                        <button type="submit" onclick="return confirm('Bạn có chắc chắn muốn xóa thương hiệu này?')">Xóa</button>
                    </form>
                </td>
            </tr>
            @endforeach
        </tbody>
    </table>

</body>
</html>
