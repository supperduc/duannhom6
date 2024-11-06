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
        for ($i = 0; $i < 5; $i++) {
            DB::table('carts')->insert([
                'user_id' => $faker->numberBetween(1, 5),
                'product_id' => $faker->numberBetween(1, 10),
                // Sử dụng optional() để trả về null trong trường hợp sản phẩm không có biến thể 
                'variant_id' => $faker->optional()->numberBetween(18, 27),
                'quantity' => $faker->numberBetween(1, 10),
                'price' => $faker->randomFloat(2, 100000, 10000000),
                'total_price' => $faker->randomFloat(2, 100000, 10000000),
                'created_at' => now(),
                'updated_at' => now(),
                'deleted_at' => null
            ]);
        }
    }
}
