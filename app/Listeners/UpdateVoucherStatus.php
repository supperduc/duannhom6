<?php

namespace App\Listeners;

use App\Events\VoucherUpdated;
use Illuminate\Contracts\Queue\ShouldQueue;
use Illuminate\Queue\InteractsWithQueue;

class UpdateVoucherStatus
{
    /**
     * Create the event listener.
     */
    public function __construct()
    {
        //
    }

    /**
     * Handle the event.
     */
    public function handle(VoucherUpdated $event)
    {
        //
        $voucher = $event->voucher;
        if ($voucher->end_date < now() || $voucher->limit <= 0) {
            $voucher->status = 'deactive';
            $voucher->save();
        }
    }
}
