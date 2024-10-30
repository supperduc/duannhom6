<?php

namespace Database\Seeders;

use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\DB;
use Faker\Factory as Faker;

class VouchersUsersSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        $faker = Faker::create();
        for ($i = 0; $i < 5; $i++) {
            DB::table('vouchers_users')->insert([
                'user_id' => $faker->numberBetween(1, 5),
                'voucher_id' => $faker->numberBetween(1, 5),
                'code' => strtoupper($faker->unique()->bothify('ABC##??')),
                'start_date' => now(),
                'end_date' => $faker->dateTimeBetween('+1 month', '+1 year'),
                'created_at' => now(),
                'updated_at' => now(),
                'deleted_at' => null
            ]);
        }
    }
}
