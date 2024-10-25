@extends('layouts.default')

@section('title')
    @parent
    Cap nhat
@endsection

@push('styles')

@endpush


@section('content')
<div class="p-4" style="min-height: 800px;">
    <form action="{{route('products.updatePutProduct', $product->id)}}" method="POST" enctype="multipart/form-data">
        @method('PUT')
        @csrf
    <div class="mb-3">
        Name:
        <input type="text" name="name" class="form-control" value="{{$product->name}}">
    </div>
    <div class="mb-3">
        product_code:
        <input type="text" name="product_code" class="form-control" value="{{$product->product_code}}">
    </div>
    <div class="mb-3">
        Image:
        <br>
        <img src="{{Storage::url($product->image)}}" alt="" width='100'> <br>
        <input type="file" name="image" class="form-control">
    </div>
    <div class="mb-3">
        price:
        <input type="text" name="price" class="form-control" value="{{$product->price}}">
    </div>
    <div class="mb-3">
        is_hot:
        <input type="text" name="is_hot" class="form-control" value="{{$product->is_hot}}">
    </div>
    <div class="mb-3">
        status:
        <input type="text" name="status" class="form-control" value="{{$product->status}}">
    </div>

    <div class="mb-3">
        view:
        <input type="text" name="view" class="form-control" value="{{$product->view}}">
    </div>
    

    <button class="btn btn-warning">Sua</button>

    </form>
</div>
@endsection


@push('scripts')

@endpush
