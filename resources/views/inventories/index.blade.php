@section('content')

    <div class="container">
        <h1>Danh sách Kho Hàng</h1>

        @if (session('success'))
            <div class="alert alert-success">
                {{ session('success') }}
            </div>
        @endif

        <a href="{{ route('inventories.create') }}" class="btn btn-primary mb-3">Thêm Kho Hàng</a>

        <table class="table">
            <thead>
                <tr>
                    <th>ID</th>
                    <th>Product ID</th>
                    <th>Variant ID</th>
                    <th>Quantity</th>
                    <th>Actions</th>
                </tr>
            </thead>
            <tbody>
                @foreach ($inventories as $inventory)
                    <tr>
                        <td>{{ $inventory->id }}</td>
                        <td>{{ $inventory->product_id }}</td>
                        <td>{{ $inventory->variant_id }}</td>
                        <td>{{ $inventory->quantity }}</td>
                        <td>
                            <a href="{{ route('inventories.show', $inventory->id) }}" class="btn btn-info">Xem</a>
                            <a href="{{ route('inventories.edit', $inventory->id) }}" class="btn btn-warning">Sửa</a>
                            <form action="{{ route('inventories.destroy', $inventory->id) }}" method="POST" style="display: inline;">
                                @csrf
                                @method('DELETE')
                                <button type="submit" class="btn btn-danger">Xóa</button>
                            </form>
                        </td>
                    </tr>
                @endforeach
            </tbody>
        </table>
    </div>


