<?php

namespace Database\Seeders;

use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\DB;
use Faker\Factory as Faker;

class PostDetailsSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        $faker = Faker::create();
        for ($i = 0; $i < 5; $i++) {
            DB::table('post_details')->insert([
                'post_id' => $faker->numberBetween(1, 5),
                'title' => $faker->sentence(6),
                'content' => $faker->text(200),
                'image' => $faker->imageUrl(640, 480, 'photo_libaries', true),
                'comment' => $faker->text(100),
                'created_at' => now(),
                'updated_at' => now()
            ]);
        }
    }
}
