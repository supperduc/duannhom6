<?php

namespace Database\Seeders;

use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\DB;

class BrandsSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        DB::table('brands')->insert([
            [
                'name' => 'Nike',
                'image' => 'https://icheck.com.vn/wp-content/uploads/2022/06/nhan-hieu-nike.jpg'
            ],
            [
                'name' => 'Bitis',
                'image' => 'https://cdn-copck.nitrocdn.com/WwybsgZzWtFojdWowVAajDJCKuMAXRVm/assets/images/optimized/rev-327d879/rubicmarketing.com/wp-content/uploads/2022/12/y-nghia-logo-bitis.jpg'
            ],
            [
                'name' => 'Adidas',
                'image' => 'https://ipleader.vn/wp-content/uploads/2019/02/5-1.jpg'
            ],
            [
                'name' => 'Converse',
                'image' => 'https://drake.vn/image/catalog/H%C3%ACnh%20content/converse-chuck-taylor-all-star-logo-play/Converse-chuck-taylor-all-star-logo-play-7.jpg'
            ],
            [
                'name' => 'Puma',
                'image' => 'https://img.vuahanghieu.com/unsafe/1200x0/left/top/smart/filters:quality(90)/https://admin.vuahanghieu.com/upload/news/2021/01/tim-hieu-lich-su-ra-doi-va-phat-trien-cua-thuong-hieu-puma-05012021111158.jpg'
            ],
            [
                'name' => 'New Blance',
                'image' => 'https://mediaelly.sgp1.digitaloceanspaces.com/uploads/2021/05/09222258/nhung-dieu-thu-vi-ve-giay-new-balance.2.jpg'
            ]
        ]);
    }
}
