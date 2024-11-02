<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * Run the migrations.
     */
    public function up()
{
    Schema::dropIfExists('tên_models');
}

public function down()
{
    Schema::create('tên_models', function (Blueprint $table) {
        $table->id();
        $table->string('ten_cot');
        // Các cột khác
        $table->timestamps();
    });
}

};
