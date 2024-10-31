<!DOCTYPE html>
<html>
<head>
    <title>Thêm Thương Hiệu</title>
</head>
<body>

    <h1>Thêm Thương Hiệu</h1>

    @if ($errors->any())
        <div>
            <ul>
                @foreach ($errors->all() as $error)
                    <li>{{ $error }}</li>
                @endforeach
            </ul>
        </div>
    @endif

    <form action="{{ route('brands.store') }}" method="POST" enctype="multipart/form-data">
        @csrf
        <label for="name">Tên Thương Hiệu:</label>
        <input type="text" name="name" required>
        
        <label for="image">Ảnh:</label>
        <input type="file" name="image" required>
        
        <button type="submit">Thêm Thương Hiệu</button>
    </form>

    <a href="{{ route('brands.index') }}">Quay lại danh sách</a>

</body>
</html>
