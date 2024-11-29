<?php

namespace App\Console;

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
            $vouchers = Voucher::all();
            foreach ($vouchers as $voucher) {
                $voucher->updateStatus();
            }
        })->hourly();
        // Lên lịch chạy command mỗi phút
        $schedule->command('orders:auto-confirm')->everyMinute();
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
