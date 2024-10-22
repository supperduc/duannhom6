<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * Run the migrations.
     */
    public function up(): void
    {
        Schema::create('products', function (Blueprint $table) {
            $table->id();
            $table->string('product_code', 10)->unique();
            $table->string('name', 100);
            $table->text('image');
            $table->decimal('price', 10, 2);
            $table->text('short_description')->nullable();
            $table->text('description')->nullable();
            $table->integer('view')->default(0);
            $table->enum('status', ['active', 'deactive']);
            $table->enum('is_hot', ['yes', 'no']);
            // Đặt khóa ngoại
            $table->unsignedBigInteger('category_id')->nullable();
            $table->foreign('category_id')->references('id')->on('categories')->onDelete('set null');
            $table->unsignedBigInteger('brand_id')->nullable();
            $table->foreign('brand_id')->references('id')->on('brands')->onDelete('set null');
            $table->timestamps();
            $table->softDeletes(); // Tạo cột soft delete (xóa mềm) để xóa dữ liệu khi không cần thông qua trang quản trị
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('products');
    }
};
