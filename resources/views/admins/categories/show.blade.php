@section('content')
<div class="container">
    <h1>Chi tiết Danh mục</h1>

    <div class="card">
        <div class="card-body">
            <h5 class="card-title">Tên: {{ $category->name }}</h5>
            <p class="card-text">Slug: {{ $category->slug }}</p>
            <p class="card-text">Ngày tạo: {{ $category->created_at }}</p>
            <p class="card-text">Ngày cập nhật: {{ $category->updated_at }}</p>
            <a href="{{ route('categories.index') }}" class="btn btn-primary">Trở về</a>
        </div>
    </div>
</div>

