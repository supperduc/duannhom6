<?php

namespace Database\Seeders;

use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\DB;
use Faker\Factory as Faker;

class ProductsSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        $faker = Faker::create();
        for ($i = 0; $i < 10; $i++) {
            DB::table('products')->insert([
                'product_code' => $faker->unique()->word(),
                'name' => $faker->sentence(3),
                'image' => "",
                'price' => $faker->numberBetween(100000, 10000000),
                "short_description" => $faker->sentence(10),
                'description' => $faker->paragraph(3),
                'view' => 0,
                'status' => 'active',
                'is_hot' => $faker->randomElement(['yes', 'no']),
                'category_id' => $faker->numberBetween(1, 5),
                'brand_id' => $faker->numberBetween(1, 6),
                'created_at' => now(),
                'updated_at' => now(),
                'deleted_at' => null
            ]);
        }
    }
}
