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
        Schema::create('vouchers', function (Blueprint $table) {
            $table->id();
            $table->string('discount_code', 20)->unique();
            $table->boolean('permanent')->nullable();
            $table->decimal('percent', 5, 2)->nullable();
            $table->longText('condition');
            $table->enum('status', ['active', 'deactive']);
            $table->date('start_date');
            $table->date('end_date');
            $table->text('limit')->nullable();
            $table->string('product_ids', 40);
            $table->unsignedBigInteger('user_id')->nullable();
            $table->foreign('user_id')->references('id')->on('users')->onDelete('set null');
            $table->timestamps();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('vouchers');
    }
};
