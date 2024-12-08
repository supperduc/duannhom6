<?php

namespace App\Console;

use App\Http\Controllers\Api\VoucherController;
use App\Models\Voucher;
use Illuminate\Console\Scheduling\Schedule;
use Illuminate\Foundation\Console\Kernel as ConsoleKernel;

class Kernel extends ConsoleKernel
{
    /**
     * Define the application's command schedule.
     */
    protected function schedule(Schedule $schedule): void
    {
        $schedule->call(function () {
            $voucherController = new VoucherController();
            $vouchers = Voucher::all();
            foreach ($vouchers as $voucher) {
                // Cập nhật trạng thái của voucher
                $voucherController->updateStatus($voucher);
                // Kiểm tra xem voucher có thay đổi không trước khi lưu
                if ($voucher->isDirty()) {
                    $voucher->save();
                }
            }
        })->everyMinute();
        // Lên lịch chạy command mỗi phút
        $schedule->command('orders:auto-confirm')->everyMinute();
        // Chạy command hàng ngày
         $schedule->command('orders:update-status')->everyMinute();
    }

    /**
     * Register the commands for the application.
     */
    protected function commands(): void
    {
        $this->load(__DIR__ . '/Commands');

        require base_path('routes/console.php');
    }

}
