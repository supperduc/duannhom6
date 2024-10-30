<?php

namespace Database\Seeders;

use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\DB;
use Faker\Factory as Faker;

class SuppliersSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        $faker = Faker::create();
        for ($i = 0; $i < 10; $i++) {
            DB::table('suppliers')->insert([
                'name' => $faker->company(),    // Tên công ty
                'image' => "",  // Hình ảnh
                'email' => $faker->unique()->safeEmail,    // Email duy nhất
                'phone' => $faker->phoneNumber(),   // Số điện thoại ngẫu nhiên
                'address' => $faker->address(),     // Địa chỉ ngẫu nhiên
                'description' => $faker->paragraph(3),  // Mô tả ngẫu nhiên trong 3 dòng
                'created_at' => now(),
                'updated_at' => now()
            ]);
        }
    }
}
