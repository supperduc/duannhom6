<!DOCTYPE html>
<html>
<head>
    <title>Sửa Thương Hiệu</title>
</head>
<body>

    <h1>Sửa Thương Hiệu</h1>

    @if ($errors->any())
        <div>
            <ul>
                @foreach ($errors->all() as $error)
                    <li>{{ $error }}</li>
                @endforeach
            </ul>
        </div>
    @endif

    <form action="{{ route('brands.update', $brand->id) }}" method="POST" enctype="multipart/form-data">
        @csrf
        @method('PUT')

        <label for="name">Tên Thương Hiệu:</label>
        <input type="text" name="name" value="{{ $brand->name }}" required>
        
        <label for="image">Ảnh (để trống nếu không thay đổi):</label>
        <input type="file" name="image">
        
        <button type="submit">Cập Nhật Thương Hiệu</button>
    </form>

    <a href="{{ route('brands.index') }}">Quay lại danh sách</a>

</body>
</html>
