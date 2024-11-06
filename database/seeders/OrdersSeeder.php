<?php

namespace Database\Seeders;

use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\DB;
use Faker\Factory as Faker;

class OrdersSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        $faker = Faker::create();
        for ($i = 0; $i < 5; $i++) {
            DB::table('orders')->insert([
                'order_code' => strtoupper($faker->unique()->bothify('ABC##??')),
                'status' => $faker->randomElement(['cxn', 'clh', 'dgh', 'ghtc', 'dh']),
                'payment_method' => $faker->randomElement(['cod', 'online']),
                'name' => $faker->name(),
                'email' => $faker->email(),
                'phone' => $faker->phoneNumber(),
                'address' => $faker->address(),
                'discount_id' => $faker->optional()->numberBetween(1, 5),
                'user_id' => $faker->optional()->numberBetween(1, 5),
                'created_at' => now(),
                'updated_at' => now(),
            ]);
        }
    }
}
