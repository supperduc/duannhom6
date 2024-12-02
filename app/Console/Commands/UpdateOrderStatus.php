<?php

namespace App\Console\Commands;

use Illuminate\Console\Command;
use App\Models\Order;
use Carbon\Carbon;

class UpdateOrderStatus extends Command
{
    /**
     * Tên và mô tả của command.
     */
    protected $signature = 'orders:update-status';

    protected $description = 'Cập nhật trạng thái đơn hàng từ "đã giao hàng" sang "đã nhận" sau 2 ngày';

    /**
     * Thực thi command.
     */
    public function handle()
    {
        // Tìm các đơn hàng có trạng thái "đã giao hàng" trong hơn 2 ngày
        $twoDaysAgo = Carbon::now()->subDays(2);

        $orders = Order::where('status', 'dagiaohang')
            ->where('updated_at', '<=', $twoDaysAgo)
            ->update(['status' => 'danhan']);

        $this->info("Đã cập nhật trạng thái cho {$orders} đơn hàng.");
    }
}
