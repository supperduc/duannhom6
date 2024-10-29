<?php

namespace Database\Seeders;

use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\DB;
use Faker\Factory as Faker;

class CartsSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        $faker = Faker::create();
        $price = $faker->numberBetween(10000, 100000);
        $quantity = $faker->numberBetween(1, 10);
        $total_price = $price * $quantity;
        for ($i = 0; $i < 3; $i++) {
            DB::table('carts')->insert([
                'user_id' => $faker->numberBetween(1, 5),
                'product_id' => $faker->numberBetween(1, 10),
                // Sử dụng optional() để trả về null trong trường hợp sản phẩm không có biến thể 
                'variant_id' => $faker->optional()->numberBetween(1, 10),
                'quantity' => $quantity,
                'price' => $price,
                'total_price' => $total_price,
                'created_at' => now(),
                'updated_at' => now(),
                'deleted_at' => null
            ]);
        }
    }
}
