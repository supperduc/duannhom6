<?php

namespace Database\Seeders;

use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\DB;
use Faker\Factory as Faker;

class OrderItemSeeder extends Seeder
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
        for ($i = 0; $i < 5; $i++) {
            DB::table('order_items')->insert([
                'order_id' => $faker->numberBetween(2, 5),
                'product_id' => $faker->numberBetween(2, 5),
                'color' => implode(',', $faker->randomElements(['đen', 'trắng'], 1)),
                'size' => implode(',', $faker->randomElements([36, 37, 38, 39, 40, 41, 42, 43, 44, 45], 1)),
                'price' => $price,
                'quantity' => $quantity,
                'total_price' => $total_price,
                'created_at' => now(),
                'updated_at' => now()
            ]);
        }
    }
}
