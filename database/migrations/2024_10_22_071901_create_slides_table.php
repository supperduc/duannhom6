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
        Schema::create('slides', function (Blueprint $table) {
            $table->id();
            $table->string('name', 100);
            $table->enum('arrow', ['on', 'off']);
            $table->enum('dots', ['on', 'off']);
            $table->enum('auto_play', ['on', 'off']);
            $table->integer('speed')->default(3000);
            $table->enum('fade', ['on', 'off']);
            $table->enum('active', ['on', 'off']);
            $table->timestamps();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('slides');
    }
};
