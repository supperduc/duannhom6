<?php

namespace Database\Seeders;

use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\DB;
use Faker\Factory as Faker;

use function Laravel\Prompts\text;

class OrdersHistoriesSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        $faker = Faker::create();
        for ($i = 0; $i < 5; $i++) {
            DB::table('orders_histories')->insert([
                'from_status' => $faker->word(),    // Tạo 1 chuỗi 1 từ ngẫu nhiên 
                'to_status' => $faker->word(),
                'note' => $faker->optional()->text(),
                'user_id' => $faker->optional()->numberBetween(1, 5),
                'bill_id' => $faker->optional()->numberBetween(4, 10),
                'created_at' => now(),
                'updated_at' => now(),
            ]);
        }
    }
}
