<?php

namespace Database\Seeders;

use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\DB;
use Faker\Factory as Faker;

class SlidesSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        $faker = Faker::create();
        for ($i = 0; $i < 5; $i++) {
            DB::table('slides')->insert([
                'name' => $faker->text(100),
                'arrow' => $faker->randomElement(['on', 'off']),
                'dots' => $faker->randomElement(['on', 'off']),
                'auto_play' => $faker->randomElement(['on', 'off']),
                'speed' => 3000,
                'fade' => $faker->randomElement(['on', 'off']),
                'active' => $faker->randomElement(['on', 'off']),
                'created_at' => now(),
                'updated_at' => now(),
            ]);
        }
    }
}
