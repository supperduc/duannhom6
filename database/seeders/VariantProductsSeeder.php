<?php

namespace Database\Seeders;

use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\DB;
use Faker\Factory as Faker;

class VariantProductsSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        $faker = Faker::create();
        for ($i = 0; $i < 10; $i++) {
            $import_price = $faker->numberBetween(100000, 10000000);
            $listed_price = $faker->numberBetween($import_price + 50000, $import_price + 50000);
            $sale_price = $faker->numberBetween($import_price, $listed_price - 1000000);
            DB::table('variant_products')->insert([
                'image' => "",
                'sale_price' =>  $sale_price,
                'quantity' => $faker->numberBetween(10, 500),
                'stock' => $faker->numberBetween(1, 50),
                'color' => implode(',', $faker->randomElements(['đen', 'trắng'], 1)), // Lấy một màu ngẫu nhiên và chuyển thành chuỗi
                'sizes' => implode(',', $faker->randomElements([36, 37, 38, 39, 40, 41, 42, 43, 44, 45], 1)),
                'product_id' => $faker->numberBetween(1, 5),
                'created_at' => now(),
                'updated_at' => now(),
                'deleted_at' => null
            ]);
        }
    }
}
