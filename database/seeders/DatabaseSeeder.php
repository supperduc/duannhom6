<?php

namespace Database\Seeders;

// use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;

class DatabaseSeeder extends Seeder
{
    /**
     * Seed the application's database.
     */
    public function run(): void
    {
        // \App\Models\User::factory(10)->create();

        // \App\Models\User::factory()->create([
        //     'name' => 'Test User',
        //     'email' => 'test@example.com',
        // ]);
        $this->call([
            BonutsPointsSeeder::class,
            BrandsSeeder::class,
            CartsSeeder::class,
            CategoriesSeeder::class,
            ColorsSeeder::class,
            FavouriteProductsSeeder::class,
            GalleriesSeeder::class,
            InventorySeeder::class,
            OrdersDetailsSeeder::class,
            OrdersSeeder::class,
            PhotoLibariesSeeder::class,
            PostDetailsSeeder::class,
            PostsSeeder::class,
            ProductsSeeder::class,
            ReviewsSeeder::class,
            RolesSeeder::class,
            SizesSeeder::class,
            SlidesSeeder::class,
            SuppliersSeeder::class,
            UsersSeeder::class,
            VariantProductsSeeder::class,
            VoucherSeeder::class,
            VouchersUsersSeeder::class
        ]);
    }
}
