<?php

namespace Database\Seeders;

use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\DB;

class CategoriesSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        DB::table('categories')->insert([
            ['name' => 'Giày chạy bộ'],
            ['name' => 'Giày đá bóng'],
            ['name' => 'Giày thời trang'],
            ['name' => 'Giày bóng rổ'],
            ['name' => 'Giày leo núi']
        ]);
    }
}
