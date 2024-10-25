<?php

namespace Database\Seeders;

use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\DB;
use Faker\Factory as Faker;

class PhotoLibariesSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        $faker = Faker::create();
        for ($i = 0; $i < 10; $i++) {
            DB::table('photo_libaries')->insert([
                // Đường dẫn tới hình ảnh ngẫu nhiên trong bảng products
                'path' => $faker->imageUrl(640, 480, 'products', true),
                'order' => 1,
                'type' => $faker->randomElement(['image', 'video']),
                'product_id' => $faker->numberBetween(1, 10),
                'slide_id' => $faker->numberBetween(1, 5),
                'created_at' => now(),
                'updated_at' => now()
            ]);
        }
    }
}
