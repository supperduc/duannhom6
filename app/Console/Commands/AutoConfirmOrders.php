<?php

namespace App\Console\Commands;

use Illuminate\Console\Command;
use App\Models\Order;
use Carbon\Carbon;

class AutoConfirmOrders extends Command
{
    // Tên và mô tả của command
    protected $signature = 'orders:auto-confirm';
    protected $description = 'Automatically confirm orders after 20 minutes of being in "Chờ xác nhận" status';

    public function __construct()
    {
        parent::__construct();
    }

    public function handle()
    {
        // Lấy thời gian hiện tại trừ đi 20 phút
        $timeThreshold = Carbon::now()->subMinutes(20);

        // Tìm các đơn hàng ở trạng thái "Chờ xác nhận" và tạo trước thời gian threshold
        $orders = Order::where('status', 'donhangdadat')
            ->where('created_at', '<=', $timeThreshold)
            ->get();

        foreach ($orders as $order) {
            // Cập nhật trạng thái thành "Xác nhận đơn hàng"
            $order->update(['status' => 'daxacnhanthongtintt']);
            $this->info("Order ID {$order->id} status updated to 'Xác nhận đơn hàng'");
        }

        $this->info('Auto-confirm process completed.');
        return 0;
    }
}