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
                'import_price' => $import_price,
                'listed_price' => $listed_price,
                'sale_price' =>  $sale_price,
                'quantity' => $faker->numberBetween(10, 500),
                'stock' => $faker->numberBetween(1, 50),
                'color_id' => $faker->numberBetween(1, 10),
                'size_id' => $faker->numberBetween(1, 10),
                'product_id' => $faker->numberBetween(1, 10),
                'created_at' => now(),
                'updated_at' => now(),
                'deleted_at' => null
            ]);
        }
    }
}
