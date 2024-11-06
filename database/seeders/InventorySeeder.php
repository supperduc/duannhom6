<?php

namespace Database\Seeders;

use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\DB;
use Faker\Factory as Faker;

class InventorySeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        $faker = Faker::create();
        for ($i = 0; $i < 10; $i++) {
            // Lấy tất cả id từ bảng 'suppliers' dưới dạng 1 mảng
            $supplier = DB::table('suppliers')->pluck('id')->toArray();
            // Lấy tất cả id từ bảng 'products' dưới dạng 1 mảng
            $product = DB::table('products')->pluck('id')->toArray();
            // Lấy tất cả id từ bảng 'variants' dưới dạng 1 mảng
            $variant = DB::table('variant_products')->pluck('id')->toArray();

            DB::table('inventories')->insert([
                'location' => $faker->text(255),
                //  Lấy ngẫu nhiên id từ bảng 'suppliers' (nhà cung cấp)
                'provide_id' => $faker->randomElement($supplier),
                // Lấy ngẫu nhiên id từ bảng 'products'
                'product_id' => $faker->randomElement($product),
                // Lấy ngẫu nhiên id từ bảng 'variants' (sản phẩm biến thế)
                'variant_id' => $faker->randomElement($variant),
                'quantity' => $faker->numberBetween(1, 10),
                'created_at' => now(),
                'updated_at' => now()
            ]);
        }
    }
}
