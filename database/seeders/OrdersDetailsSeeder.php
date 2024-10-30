<?php

namespace Database\Seeders;

use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\DB;
use Faker\Factory as Faker;

class OrdersDetailsSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        $faker = Faker::create();

        // Lấy các ID hợp lệ từ các bảng khác
        $productIds = DB::table('products')->pluck('id')->toArray();
        $variantIds = DB::table('variant_products')->pluck('id')->toArray();
        $orderIds = DB::table('orders')->pluck('id')->toArray();
        $userIds = DB::table('users')->pluck('id')->toArray(); // Nếu có bảng users

        for ($i = 0; $i < 5; $i++) {
            DB::table('orders_details')->insert([
                'product_name' => $faker->word(),
                'product_variant_image' => $faker->imageUrl(), // Thay đổi để lấy URL hình ảnh thực
                'import_price' => $faker->numberBetween(10000, 1000000),
                'listed_price' => $faker->numberBetween(20000, 2000000),
                'sale_price' => $faker->numberBetween(10000, 1000000),
                'quantity' => $faker->numberBetween(1, 10),
                'product_id' => $faker->randomElement($productIds), // Chọn ngẫu nhiên từ các ID hợp lệ
                'variant_id' => $faker->randomElement($variantIds), // Chọn ngẫu nhiên từ các ID hợp lệ
                'order_id' => $faker->randomElement($orderIds), // Chọn ngẫu nhiên từ các ID hợp lệ
                'user_id' => $faker->randomElement($userIds), // Chọn ngẫu nhiên từ các ID hợp lệ
                'created_at' => now(),
                'updated_at' => now(),
            ]);
        }
    }
}
