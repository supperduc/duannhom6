<?php

namespace Database\Seeders;

use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\DB;
use Faker\Factory as Faker;
use Illuminate\Support\Str;

class UsersSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        $faker = Faker::create();
        for ($i = 0; $i < 5; $i++) {
            DB::table('users')->insert([
                'user_code' => $faker->unique()->text(20),  // Mã người dùng duy nhất
                'name' => $faker->name(),
                'email' => $faker->unique()->safeEmail(),
                'email_verified_at' => null,
                'phone' => $faker->phoneNumber(),
                'image' => "",
                'address' => $faker->address(),
                'password' => bcrypt('1234'),   // Mã hóa mật khẩu
                'status' => 'active',
                'role_id' => rand(1, 3),
                'remember_token' => Str::random(10),    //Token ngẫu nhiên cho tính năng 'remember me'
                'created_at' => now(),
                'updated_at' => now(),
                'deleted_at' => null,
            ]);
        }
    }
}
