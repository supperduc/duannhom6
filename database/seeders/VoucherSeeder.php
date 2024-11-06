<?php

namespace Database\Seeders;

use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\DB;
use Faker\Factory as Faker;

class VoucherSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        $faker = Faker::create();
        for ($i = 0; $i < 5; $i++) {
            DB::table('vouchers')->insert([
                'discount_code' => strtoupper($faker->unique()->bothify('ABC##??')),    // Tạo mã giảm giá với số và chữ cái, đưa vào trong 'strtoupper' (In hoa)
                'permanent' => $faker->boolean(),
                'percent' => $faker->randomFloat(2, 5, 50),
                'condition' => $faker->text(100),
                'status' => 'active',
                'start_date' => now(),  //Ngày bắt đầu mã giảm giá (Ngày hiện tại)
                'end_date' => $faker->dateTimeBetween('+1 year', '+1 month'),   // Ngày kết thúc, ngẫu nhiên 1 tuần đến 1 tháng sau khi bắt đầu
                'limit' => $faker->numberBetween(1, 10),
                // Lấy 3 sản phẩm ngẫu nhiên trong số từ 1 -> 5
                'product_ids' => implode(',', $faker->randomElements([1, 2, 3, 4, 5], $faker->numberBetween(1, 3))),
                'user_id' => $faker->numberBetween(1, 5),
                'created_at' => now(),
                'updated_at' => now(),
            ]);
        }
    }
}
