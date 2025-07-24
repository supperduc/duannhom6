<?php

namespace Database\Seeders;

use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\DB;
use Faker\Factory as Faker;

class PostsSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        $faker = Faker::create();
        $user_ids = DB::table('users')->whereIn('role_id', [2])->pluck('id')->toArray();
        for ($i = 0; $i < 2; $i++) {
            DB::table('posts')->insert([
                'user_id' => $faker->randomElement($user_ids),
                'name' => $faker->sentence(),
                'image' => "",
                'description' => $faker->paragraphs(3, true),
                'posting_date' => $faker->dateTime(),
                'created_at' => now(),
                'updated_at' => now(),
                'deleted_at' => null,
            ]);
        }
    }
}
