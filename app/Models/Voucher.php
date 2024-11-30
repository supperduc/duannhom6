<?php
namespace App\Models;

use App\Events\VoucherUpdated;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\SoftDeletes;

class Voucher extends Model
{
    use HasFactory, SoftDeletes;
    protected $table = "vouchers";
    protected $fillable = [
        'id',
        'discount_code',
        'type',
        'condition',
        'status',
        'start_date',
        'end_date',
        'limit',
        'product_ids',
        'user_ids',
        'created_at',
        'updated_at',
        'fixed',
        'value',
        'deleted_at',
        'is_special'
    ];

    protected $casts = [ 'product_ids' => 'array', 'user_ids' => 'array','is_special' => 'boolean' ];
    protected $dates = [ 'start_date', 'end_date', 'created_at', 'updated_at','deleted_at' ];
    //kết nối product
    public function products() {
        return $this->belongsTo(Product::class,'product_ids');
    }
    //kết nối user
    public function users() {
        return $this->belongsTo(User::class, 'user_ids');
    }
    public function orders() {
        return $this->belongsTo(Order::class, 'discount_id');
    }
    // // Xét voucher có phải đặc biệt không và hạn sử dụng
    // public function isDeactive() {
    //     if ($this->is_special) {
    //         return $this->end_date < now();
    //     }
    //     else {
    //         return $this->end_date < now() || $this->limit <= 0;
    //     } }

    // //cập nhật giá trị voucher nếu áp dụng điều kiện
    // public function updateStatus() {
    //     //voucher lưu trạng thái
    //     if ($this->isDeactive()) {
    //         $this->status = 'deactive';
    //         $this->product_ids = $this->product_ids ? null : $this->product_ids;
    //         $this->user_ids = $this->user_ids ? null : $this->user_ids;

    //     } else {
    //         $this->status = 'active';
    //     }
    //     $this->save();
    // }
    //     //áp dụng voucher
    //     public function applyDiscount($orderTotal) {
    //         // Kiểm tra điều kiện
    //         if ($this->status !== 'active' || $orderTotal < $this->condition) {
    //             return 0;
    //         }

    //         // Tính toán giảm giá
    //         if ($this->type == 'percent') {
    //             $percentDiscount = ($orderTotal * $this->value) / 100;
    //             // Sử dụng giá trị fixed làm giới hạn giảm giá tối đa
    //             return min($percentDiscount, $this->fixed);
    //         }

    //         // Giảm giá cố định
    //         return $this->fixed;
    //     }

    protected static function booted()
    {
        // static::updated(function ($voucher) {
        //     event(new VoucherUpdated($voucher));
        // });
        static::deleting(function ($voucher) {
            // Chuyển các trường product_ids và user_ids về null khi xóa mềm
            $voucher->product_ids = null;
            $voucher->user_ids = null;
            $voucher->save();
        });
    }
}

