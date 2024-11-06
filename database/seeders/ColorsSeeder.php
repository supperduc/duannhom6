<?php

namespace Database\Seeders;

use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\DB;

class ColorsSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        DB::table('colors')->insert([
            [
                'name' => 'Black',
                'color_code' => '#000000',
            ],
            [
                'name' => 'White',
                'color_code' => '#FFFFFF',
            ],
            [
                'name' => 'Red',
                'color_code' => '#FF0000',
            ],
            [
                'name' => 'Blue',
                'color_code' => '#0000FF',
            ],
            [
                'name' => 'Green',
                'color_code' => '#008000',
            ],
            [
                'name' => 'Yellow',
                'color_code' => '#FFFF00',
            ],
            [
                'name' => 'Orange',
                'color_code' => '#FFA500',
            ],
            [
                'name' => 'Purple',
                'color_code' => '#800080',
            ],
            [
                'name' => 'Pink',
                'color_code' => '#FFC0CB',
            ],
            [
                'name' => 'Gray',
                'color_code' => '#808080',
            ]
        ]);
    }
}
