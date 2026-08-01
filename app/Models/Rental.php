<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Rental extends Model
{
    use HasFactory;

    // Daftarkan semua kolom yang boleh diisi secara langsung (Mass Assignment)
    protected $fillable = [
        'user_id',
        'car_id',
        'start_date',
        'end_date',
        'total_days',
        'total_cost',
        'status',
        'returned_at',
    ];

    /**
     * Relasi ke model User (Penyewa)
     */
    public function user()
    {
        return $this->belongsTo(User::class);
    }

    /**
     * Relasi ke model Car (Mobil yang disewa)
     */
    public function car()
    {
        return $this->belongsTo(Car::class);
    }
}