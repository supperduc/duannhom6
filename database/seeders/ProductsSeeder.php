<?php

namespace Database\Seeders;

use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\DB;
use Faker\Factory as Faker;
use Illuminate\Support\Facades\File;

class ProductsSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        $products = [
            [
                'product_code' => 'PRO-003',
                'name' => 'Giày Chạy Bộ Nữ Nike Flex Experience Run 12 - Trắng',
                'image' => 'public/images_products/PRO-003.png',
                'price' => '1426000',
                'short_description' => '
                Nhãn hiệu: Nike 
                SKU: PRO-003
                ',
                'description' => 'GIÀY CHẠY BỘ NỮ NIKE FLEX EXPERIENCE RUN 12 - TRẮNG
Giày Chạy Bộ Nữ Nike Flex Experience Run 12 là sự lựa chọn hoàn hảo cho những bạn gái yêu thích cảm giác thoải mái, tự do trong khi chạy bộ. Nếu bạn đang tìm kiếm một đôi giày chạy bộ nhẹ nhàng, linh hoạt, hỗ trợ vừa đủ thì Giày Chạy Bộ Nữ Nike Flex Experience Run 12 chính là lựa chọn lý tưởng.

THÔNG SỐ
Thiết kế tối giản, gọn nhẹ, ôm vừa vặn theo hình dạng bàn chân
Rãnh linh hoạt trên đế ngoài giúp bàn chân chuyển động tự do hỗ trợ bám đường
Cấu trúc đế giữa có độ cao thấp giảm thiểu trọng lượng tổng thể
Thân giày mềm mại, ôm chân, thoáng khí
Mã sản phẩm: PRO-003',
                'category_id' => 1,
                'brand_id' => 1,
            ],

            [
                'product_code' => 'PRO-004',
                'name' => 'Giày Chạy Bộ Nam Nike Pegasus 40 "Eliud Kipchoge" - Trắng',
                'image' => 'public/images_products/PRO-004.png',
                'price' => '2644000',
                'short_description' => 'Nhãn hiệu: Nike 
                SKU: PRO-004',
                'description' => 'GIÀY CHẠY BỘ NAM NIKE AIR ZOOM PEGASUS 40 EK
Giày Chạy Bộ Nam Nike Air Zoom Pegasus 40 Ek - Đôi giày chạy bộ tuyệt vời cho bạn cảm giác êm ái, linh hoạt và tự tin. Đôi giày này kế thừa những ưu điểm của dòng Pegasus truyền thống, đồng thời tăng cường sự thoải mái cho cổ chân và ngón chân. Bạn có thể chạy bất cứ khi nào, bất cứ đâu với đôi giày này, một người bạn đồng hành đáng tin cậy. Phiên bản này còn là một lời tri ân đến Eliud Kipchoge, người đã phá vỡ giới hạn của con người trong môn chạy bộ. Đôi giày có thiết kế mang phong cách của anh, cùng những lời nhắn nhủ từ Eliud để khích lệ bạn chạy về đích

THÔNG SỐ
Trọng lượng: 288g (size 9 cho nam giới) - nhẹ nhàng và thoải mái, giúp bạn giữ năng lượng trong mỗi bước chạy
Độ cao đế từ gót đến ngón chân: 10mm - Tạo ra một cảm giác tự nhiên và thoải mái cho bàn chân
Không phải là sản phẩm bảo hộ cá nhân (PPE): Được thiết kế cho mục đích chạy bộ và thoải mái, không dành cho việc bảo vệ cá nhân
Mã sản phẩm: PRO-004',
                'category_id' => 1,
                'brand_id' => 1,
            ],

            [
                'product_code' => 'PRO-005',
                'name' => 'Giày đá bóng adidas Predator Elite TF Vivid Horizon - Platin Metallic',
                'image' => 'public/images_products/PRO-005.png',
                'price' => '2800000',
                'short_description' => 'Nhãn hiệu: Adidas 
                SKU: PRO-005',
                'description' => 'Giày đá bóng adidas Predator Elite TF Vivid Horizon - Platin Metallic/Aurora Black/Turbo IF6373 là phiên bản cao cấp dành chuyên cho sân cỏ nhân tạo 5-7 người. "Platin Metallic/Aurora Black/Carbon" là sự kết hợp đầy ấn tượng trên phiên bản Predator 24. Sắc vàng ánh kim "Platinum Metallic" chủ đạo mang đến vẻ ngoài sang trọng và đẳng cấp cho Predator 24. Adidas đã khéo léo kết hợp cùng sắc đen "Aurora Black" và điểm xuyết bằng các chi tiết màu đỏ "Carbon" nổi bật, tạo nên tổng thể hài hòa và đầy thu hút.
Mã sản phẩm: PRO-005',
                'category_id' => 2,
                'brand_id' => 3,
            ],

            [
                'product_code' => 'PRO-006',
                'name' => 'Giày đá bóng adidas F50 League TF Dark Spark - Core Black',
                'image' => 'public/images_products/PRO-006.png',
                'price' => '1950000',
                'short_description' => 'Nhãn hiệu: Adidas 
                SKU: PRO-006',
                'description' => 'Giày đá bóng adidas F50 League TF Dark Spark - Core Black/Iron Metal/Gold Metallic IF1337 là phiên bản phổ thông dành chuyên cho sân cỏ nhân tạo 5-7 người. adidas F50 Dark Spark  khoác lên mình gam màu Đen nổi bật, cá tính, cùng với sự kết hợp logo 3 sọc màu bạc giúp đôi giày trở nên mạnh mẽ hơn.
                Công nghệ của phiên bản Giày đá bóng adidas F50 League TF : 

- Upper làm từ sợi tổng hợp Fiberskin siêu mỏng và đàn hồi, mang đến sự thoải mái và cảm giác chạm bóng thật chân nhất cho người chơi. 

- Phủ lên trên là công nghệ Sprintgrid được phủ ở những khu vực tiếp xúc bóng sẽ giúp tăng ma sát khi tiếp xúc với bóng, giúp người mang có thể dễ dàng kiểm soát và rê bóng tốt hơn.

- Khung bọc gót TPU giúp bảo vệ gót chân, hạn chế tình trạng nhấc gót khi thi đấu ở cường độ cao. 

- Đệm gót được làm bằng vải nhung hạn chế tình trạng phồng gót khi thi đấu.
Mã sản phẩm: PRO-006',
                'category_id' => 2,
                'brand_id' => 3,
            ],

            [
                'product_code' => 'PRO-007',
                'name' => 'Giày đá bóng adidas F50 Elite FG Advancement - Footwear White',
                'image' => 'public/images_products/PRO-007.png',
                'price' => '4500000',
                'short_description' => 'Nhãn hiệu: Adidas 
                SKU: PRO-007',
                'description' => 'Giày đá bóng adidas F50 Elite FG Advancement - Footwear White/Solar Red/Lucid Blue IF8818 là phiên bản cao cấp dành chuyên cho sân cỏ tự nhiên 11 người. adidas F50 Elite FG Advancement  khoác lên mình 3 gam màu "Trắng/Đỏ cam/Xanh lam" đầy năng động, cá tính, mang đến cho người chơi sự tự tin và nổi bật trên sân cỏ.
                Công nghệ của phiên bản Giày đá bóng adidas F50 Elite FG Advancement - Footwear White/Solar Red/Lucid Blue IF8818: 

- Lấy cảm hứng từ người tiền nhiệm, Adidas F50 có thân giày làm từ sợi tổng hợp Fibertouch siêu mỏng và nhẹ, mang đến sự thoải mái và cảm giác chạm bóng thật chân nhất cho người chơi. 

- Phủ lên trên là công nghệ Sprintweb 3D được phủ ở những khu vực tiếp xúc bóng sẽ giúp tăng ma sát khi tiếp xúc với bóng, hỗ trợ cho những tình huống rê dắt bóng ở tốc độ cao.

- Đặc biệt, trên thế hệ F50 mới này, adidas đã trình làng công nghệ đế ngoài hoàn toàn mới với tên gọi Sprint Frame 360. Đế ngoài này sẽ bao gồm những đinh hình mũi tên ở giữa, và hình bán trụ ở phía ngoài nhằm tạo sự vững chắc cho bàn chân khi bứt tốc, hỗ trợ tốc độ đa khả năng tăng tốc. 

- Lười gà rời với công nghệ Compression Fit Tunnel được làm mỏng nhưng chắc chắn tạo nên cảm giác vừa vặn nhất cho bàn chân người mang. 
Mã sản phẩm: PRO-007',
                'category_id' => 2,
                'brand_id' => 3,
            ],

            [
                'product_code' => 'PRO-008',
                'name' => 'Giày đá bóng adidas Predator League L TF - Footwear White/Silver Metal IE2613',
                'image' => 'public/images_products/PRO-008.png',
                'price' => '1750000',
                'short_description' => 'Nhãn hiệu: Adidas 
                SKU: PRO-008',
                'description' => 'Giày đá bóng adidas Predator League L TF - Footwear White/Silver Metallà mẫu giày cỏ nhân tạo phân khúc phổ thông dành cho mặt sân cỏ nhân tạo 5 người. Khi chiêm ngưỡng dòng Predator 24, bạn sẽ bị mê hoặc bởi vẻ đẹp thuần khiết, tối giản của nó. Đặc biệt, logo của adidas được thể hiện khéo léo và tinh tế trên mỗi đôi giày, không quá nổi bật nhưng vẫn đủ để thể hiện cá tính của thương hiệu. Sự kết hợp tổng thể hoàn hảo giữa màu trắng tinh khôi và họa tiết tinh xảo tạo nên một diện mạo không thể rời mắt cho bộ ba Predator 24.
                Về công nghệ của phiên bản adidas Predator League L TF - Footwear White/Silver Metal :

adidas Predator League L TF gây ấn tượng khi sử dụng công nghệ tân tiến HybridFeel với chất liệu sợi dệt nhân tạo để mang lại cảm giác thoải mái và vừa vặn hỗ trợ tối đa trong việc kiểm soát bóng.

Thiết kế vân cao su Strikescale mô phỏng các vân nổi Strikeskin, đặc trưng cho mỗi phiên bản của dòng giày Predator qua các năm, giúp tăng độ bám đáng kể cho các cú sút thêm chuẩn xác. 

Đế giữa Lightstrike dáng thấp và đế đinh bằng cao su tăng độ bám sân giúp người chơi dễ dàng xoay chuyển cũng như bức tốc.
Mã sản phẩm: PRO-008',
                'category_id' => 2,
                'brand_id' => 3,
            ],

            [
                'product_code' => 'PRO-009',
                'name' => 'Giày bóng rổ unisex All Pro NITRO™',
                'image' => 'public/images_products/PRO-009.png',
                'price' => '3999000',
                'short_description' => 'Nhãn hiệu: Puma 
                SKU: PRO-009',
                'description' => 'Trải nghiệm công nghệ NITRO™ đỉnh cao trên sân bóng với đôi giày bóng rổ All Pro NITRO! Được thiết kế nổi bật với phần thân giày từ chất liệu lưới kỹ thuật cùng phần đế ngoài cao su chống trượt, All Pro NITRO™ không chỉ mang đến sự thoải mái và linh hoạt tối ưu cho mọi pha di chuyển trên sân mà còn hứa hẹn sẽ giúp bạn bứt phá mọi giới hạn.
 
Thương hiệu: Puma
Xuất xứ: Đức
Giới tính: Unisex
Kiểu dáng: Giày bóng rổ
Màu sắc: White
Chất liệu: 62% Textile, 38% Synthetic
Lớp lót: 100% Textile
Đế: 100% Rubber
Thiết kế: 
Phom giày ôm chân với phần cong nhẹ ở gót, dễ dàng di chuyển
Công nghệ All Pro NITRO™ và đế giữa NITROFOAM™ êm ái, linh hoạt 
Đế ngoài bằng cao su chống trơn trượt, mài mòn cao
Trang trí dải màu độc đáo dọc theo thân giày 
Màu sắc hiện đại, dễ phối với nhiều trang phục và phụ kiện khác
Mã sản phẩm: PRO-009',
                'category_id' => 4,
                'brand_id' => 5,
            ],

            [
                'product_code' => 'PRO-010',
                'name' => 'Giày bóng rổ unisex Court Rider Chaos',
                'image' => 'public/images_products/PRO-010.png',
                'price' => '1199000',
                'short_description' => 'Nhãn hiệu: Puma 
                SKU: PRO-010',
                'description' => 'Chất liệu: Mesh. Đế: Rubber
Kiểu dáng giày sneaker bóng rổ cổ thấp
Phần đế cao su ma sát tốt giúp di chuyển dễ dàng
Đệm EVA nhẹ nhàng và êm ái, hỗ trợ mọi hoạt động
Gam màu hiện đại dễ dàng phối với nhiều trang phục và phụ kiện
Xuất xứ thương hiệu: Đức
Mã sản phẩm: PRO-010',
                'category_id' => 4,
                'brand_id' => 5,
            ],

            [
                'product_code' => 'PRO-011',
                'name' => 'Giày bóng rổ nam MB.02 Lo',
                'image' => 'public/images_products/PRO-011.png',
                'price' => '2799000',
                'short_description' => 'Nhãn hiệu: Puma 
                SKU: PRO-011',
                'description' => 'Phiên bản giày bóng rổ MB.02 Lo không kém phần gây chú ý như phiên bản đầu tiên, vẫn mang đậm phong cách mạnh mẽ và đặc trưng của cầu thủ Melo. Với đế giữa được tích hợp công nghệ NITRO™ giúp bạn bay cao trên sân bóng, trong khi đế ngoài bằng cao su chống trượt giúp bạn thực hiện những pha ném một cách dễ dàng, để bạn có thể tự tin tỏa sáng trên sân.
 
Thương hiệu: Puma
Xuất xứ: Đức
Giới tính: Nam
Kiểu dáng: Giày bóng rổ
Màu sắc: White
Chất liệu: Vải lưới
Thiết kế:
Phom ôm chân, dễ dàng di chuyển
Công nghệ bọt hiệu suất cao NITRO™
Đế ngoài cao su giúp cung cấp lực kéo trên mọi bề mặt
Gam màu hiện đại dễ dàng phối với nhiều trang phục và phụ kiện
Mã sản phẩm: PRO-011',
                'category_id' => 4,
                'brand_id' => 5,
            ],

            [
                'product_code' => 'PRO-012',
                'name' => 'Giày bóng rổ nam MB.02',
                'image' => 'public/images_products/PRO-012.png',
                'price' => '2899000',
                'short_description' => 'Nhãn hiệu: Puma 
                SKU: PRO-012',
                'description' => 'MB.02 - đôi giày bóng rổ đình đám trong dòng sản phẩm PUMA Hoops của LaMelo Ball. Được tích hợp công nghệ bọt hiệu suất cao NITRO™, MB.02 là một biểu tượng không thể phủ nhận. Thêm vào đó, cách phối màu đế lốm đốm trên nền đen chính là một điểm nhấn đặc biệt khiến đôi giày trở thành item nổi bật không gì sánh bằng.
 
Thương hiệu: Puma
Xuất xứ: Đức
Giới tính: Nam
Kiểu dáng: Giày bóng rổ
Màu sắc: Black
Chất liệu: Vải lưới
Thiết kế:
Phom ôm chân, dễ dàng di chuyển
Công nghệ bọt hiệu suất cao NITRO™
Đế ngoài cao su chống trơn trượt, mài mòn cao
Gam màu hiện đại dễ dàng phối với nhiều trang phục và phụ kiện

Logo: Chi tiết logo LaMelo Ball nổi bật ở gót sau và trên lưỡi giày
Mũi giày tròn
Dây quai: Dây thắt mảnh, có thể điều chỉnh dễ dàng   
Thoáng khí: Có lớp lót thoáng khí  
Thích hợp dùng trong các dịp: Tập luyện thể thao, hoạt động ngoài trời,...
Xu hướng theo mùa: Sử dụng được tất cả các mùa trong năm
Mã sản phẩm: PRO-012',
                'category_id' => 4,
                'brand_id' => 5,
            ],

            [
                'product_code' => 'PRO-013',
                'name' => 'Giày Thời Trang Unisex Converse Chuck Taylor All Star',
                'image' => 'public/images_products/PRO-013.png',
                'price' => '1021000',
                'short_description' => 'Nhãn hiệu: Converse 
                SKU: PRO-013',
                'description' => 'GIÀY THỜI TRANG UNISEX CONVERSE CHUCK TAYLOR ALL STAR
Bắt đầu từ những năm 1917, đôi giày cổ cao Converse Chuck Taylor All Star đã trở thành biểu tượng thời trang của toàn cầu với các chi tiết đặc trưng – thân giày bằng vải canvas, mũi giày hoa văn kim cương và logo Chuck Taylor ở mắt cá chân đã mang lại sự phối hợp hoàn hảo về kiểu dáng cũng như độ bền bỉ của dôi giày này. Giày được tích hợp lớp đế lót OrthoLite mang lại sự êm ái cho bàn chân. Đơn giản nhưng luôn phong cách.

THÔNG SỐ
Giày sneaker cổ cao với chất liệu vải canvas cổ điển
Kiểu dáng mang tính biểu tượng
Logo Chuck Taylor ở mắt cá
Đế lót OrthoLite mang lại sự thoải mái
Mũi giày với họa tiết kim cương
Mã sản phẩm: PRO-013',
                'category_id' => 3,
                'brand_id' => 4,
            ],

            [
                'product_code' => 'PRO-014',
                'name' => 'Giày Thời Trang Unisex Converse Chuck Taylor All Star - Trắng',
                'image' => 'public/images_products/PRO-014.png',
                'price' => '954000',
                'short_description' => 'Nhãn hiệu: Converse 
                SKU: PRO-014',
                'description' => 'GIÀY THỜI TRANG UNISEX CONVERSE CHUCK TAYLOR ALL STAR
Ra mắt lần đầu năm 1917 với tư cách là một đôi giày bóng rổ, giày Converse All Star ban đầu được bậc thầy bóng rổ Chuck Taylor quảng bá cho sự linh hoạt và lợi ích trên sân bóng. Tuy nhiên qua nhiều thập kỷ, một điều đáng kinh ngạc đã xảy ra: đôi giày thể thao với kiểu dáng mang phong cách vượt thời gian và logo đặc trưng ở mắt cá này đã được các nghệ sĩ, nhạc sĩ và những người nổi tiếng yêu thích và mang biểu diễn tạo nên cơn sốt trên toàn cầu – và chúng vẫn được yêu thích cho đến ngày nay.

THÔNG SỐ
Chất liệu vải canvas nhẹ, linh hoạt
Đế cao su lưu hóa mang lại độ bền
Các khoen thông khí được tích hợp mang lại sự thoải mái tối đa
Mã sản phẩm: PRO-014',
                'category_id' => 3,
                'brand_id' => 4,
            ],

            [
                'product_code' => 'PRO-015',
                'name' => 'Giày Thời Trang Unisex Converse Run Star Hike - Trắng',
                'image' => 'public/images_products/PRO-015.png',
                'price' => '1466000',
                'short_description' => 'Nhãn hiệu: Converse 
                SKU: PRO-015',
                'description' => 'GIÀY THỜI TRANG UNISEX CONVERSE RUN STAR HIKE CANVAS PLATFORM 
Một sự phát triển thiết kế của Chuck Taylor All Star đến từ thương hiệu Converse, đôi giày lấy cảm hứng từ giày đi bộ đường dài, nổi bật với phần đế được thiết kế vô cùng độc đáo. 

THÔNG SỐ
Phần trên bằng vải 
Lưỡi Accordion cho độ ổn định cao hơn
Đế lót Ortholite tạo sự thoải mái
Đế giữa EVA kết hợp với đế ngoài có kiểu dáng máy kéo 
Mã sản phẩm: PRO-015',
                'category_id' => 3,
                'brand_id' => 4,
            ],

            [
                'product_code' => 'PRO-016',
                'name' => 'Giày Thời Trang Unisex Converse Chuck Taylor All Star Mono Canvas - Đen',
                'image' => 'public/images_products/PRO-016.png',
                'price' => '1030000',
                'short_description' => 'Nhãn hiệu: Converse 
                SKU: PRO-016',
                'description' => 'Tính năng nổi bật Giày Converse Chuck Taylor All Star
Sử dụng chất liệu vải canvas:
Phần thân giày được sử dụng vải canvas với độ bền cao và có khả năng chống nước tốt nên không phải lo vấn đề về màu sắc sẽ mau phai, dễ dàng vệ sinh.
Êm ái khi mang:
Lớp đệm Cloudfoam được đặt ở phần đế giày giúp đôi chân bạn cảm nhận chân thật sự êm ái tốt nhất khi sử dụng.
Đế cao su:
Chống trơn trượt, có độ bám cao khi tie
Mã sản phẩm: PRO-016',
                'category_id' => 3,
                'brand_id' => 4,
            ],

            [
                'product_code' => 'PRO-017',
                'name' => 'Giày Thời Trang Unisex Converse Chuck 70 Mule Recycled Canvas',
                'image' => 'public/images_products/PRO-017.png',
                'price' => '1327000',
                'short_description' => 'Nhãn hiệu: Converse 
                SKU: PRO-017',
                'description' => 'GIÀY THỜI TRANG UNISEX CONVERSE CHUCK 70 MULE RECYCLED CANVAS
Một thiết kế hoàn toàn mới đã biến đôi Chuck 70 truyền thống thành một đôi giày mule cá tính và phong cách. Các chi tiết đường may và kiểu dáng cách điệu mang lại vẻ ngoài bắt mắt với đế giữa bóng loáng, đệm lót OrthoLite. Đặc biệt hơn, phần upper của sản phẩm được làm từ chất liệu vải tái chế thân thiện với môi trường.

THÔNG SỐ
Kiểu dáng giày slip on với 100% vải PET tái chế
Các đường may cong, kín tạo kiểu cho thân giày
Các chi tiết của Chuck 70 được cách điệu
Kiểu dáng cổ điển
Đệm lót OrthoLite mang lại sự thoải mái
Mã sản phẩm: PRO-017',
                'category_id' => 3,
                'brand_id' => 4,
            ],

            [
                'product_code' => 'PRO-018',
                'name' => 'Giày Chạy Bộ Nữ New Balance Fresh Foam X 860V12 - Đen',
                'image' => 'public/images_products/PRO-018.png',
                'price' => '1315000',
                'short_description' => 'Nhãn hiệu: Neu Balance 
                SKU: PRO-018',
                'description' => 'GIÀY CHẠY BỘ NỮ NEW BALANCE FRESH FOAM X 860V12
Giày chạy bộ nam 860v12 được thiết kế để hỗ trợ bền bỉ và thoải mái. Đế giữa của Fresh Foam cung cấp lớp đệm siêu mềm, kết hợp với các công nghệ vượt trội khác tạo nên một vẻ ngoài đầy thời trang, gọn nhẹ và hỗ trợ bạn tối đa trên mỗi chặng đường.

THÔNG SỐ 
Đệm đế giữa Fresh Foam được thiết kế mang lại một chuyến đi siêu êm ái và nhẹ nhàng
Phần trên được thiết kế lưới kết hợp chi tiết thêu ở một số vị trí 
Đệm gót chân đúc ở đế ngoài giúp kiểm soát chuyển động của gót chân 
Đế ngoài phần bàn chân trước bằng cao su thổi 
Chi tiết phản quang 
Mã sản phẩm: PRO-018',
                'category_id' => 1,
                'brand_id' => 6,
            ],

            [
                'product_code' => 'PRO-019',
                'name' => 'Giày Chạy Bộ Nữ New Balance Fresh Foam X 880V13 - Trắng',
                'image' => 'public/images_products/PRO-019.png',
                'price' => '2055000',
                'short_description' => 'Nhãn hiệu: Neu Balance 
                SKU: PRO-019',
                'description' => 'GIÀY THỂ THAO NỮ NEW BALANCE FRESH FOAM X 880V13 / W880V13
Chuẩn bị trải nghiệm chạy độc đáo với Giày Thể Thao Nữ New Balance Fresh Foam X 880V13 / W880V13. Đôi giày này kết hợp sự thoải mái vượt trội từ đế giữa Fresh Foam X và độ bền cao su NDurance, giúp bạn luôn tự tin và thoải mái trong mọi bước chạy. Với thiết kế hiện đại và thanh lịch, đây chắc chắn là đôi giày hoàn hảo cho cả mục đích hàng ngày và chạy bộ.

THÔNG SỐ
Đế giữa Fresh Foam X với khoảng 3% thành phần sinh học mang đến trải nghiệm đệm tốt nhất từ Fresh Foam cho sự thoải mái không giới hạn
Upper được thiết kế bằng lưới kỹ thuật số mang đến cảm giác hiện đại, tối ưu hóa sự vừa vặn và thoải mái.
Công nghệ đế ngoài cao su NDurance mang đến độ bền vượt trội ở các khu vực chịu áp lực cao để kéo dài tuổi thọ của đôi giày.
Khoảng cách đế giữa 10mm (xấp xỉ)
Trọng lượng 238 gram (8.4 oz)
Mã sản phẩm: PRO-019',
                'category_id' => 1,
                'brand_id' => 6,
            ],

            [
                'product_code' => 'PRO-020',
                'name' => 'Giày Chạy Bộ Nam New Balance Fresh Foam Roav V2 - Đen',
                'image' => 'public/images_products/PRO-020.png',
                'price' => '737000',
                'short_description' => 'Nhãn hiệu: Neu Balance 
                SKU: PRO-020',
                'description' => 'GIÀY CHẠY BỘ NAM NEW BALANCE FRESH FOAM ROAV V2

Cho dù bạn đang tập gym hay dạo phố, hãy nâng phong cách thể thao của bạn lên một tầm cao mới với giày sneaker nữ Fresh Foam Roav v2. Màu sắc năng động sẽ tạo sự mạnh mẽ cho bước đi của bạn, với chất liệu tổng hợp và lưới thoáng khí giúp bạn thoải mái suốt cả ngày dài. Đệm giữa Fresh Foam và đế ngoài bằng cao su mềm mại giúp bạn đi được quãng đường xa.

THÔNG SỐ 

Đệm đế giữa Ground Contact Fresh Foam với vỏ đế ngoài bằng cao su mang đến một chuyến đi siêu đệm, nhẹ trong khi cung cấp khả năng chống mài mòn khi cần thiết
Phần trên (upper) đan sành điệu với các chi tiết bằng da
Gối hỗ trợ gót chân để mang cả ngày
Chênh lệch: 8 mm
Mã sản phẩm: PRO-020',
                'category_id' => 1,
                'brand_id' => 6,
            ]
        ];

        foreach ($products as $product) {
            DB::table('products')->insert([
                'product_code' => $product['product_code'],
                'name' => $product['name'],
                'image' => $product['image'],
                'price' => $product['price'],
                'short_description' => $product['short_description'],
                'description' => $product['description'],
                'view' => 0,
                'status' => 'active',
                'is_hot' => 'yes',
                'category_id' => $product['category_id'],
                'brand_id' => $product['brand_id'],
            ]);
        }
    }
}
