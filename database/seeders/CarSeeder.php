<?php

namespace Database\Seeders;

use App\Models\Car;
use Illuminate\Database\Seeder;

class CarSeeder extends Seeder
{
    public function run(): void
    {
        Car::create(['brand' => 'Toyota', 'model' => 'Avanza Veloz', 'plate_number' => 'B 1234 ABC', 'rental_rate_per_day' => 350000]);
        Car::create(['brand' => 'Honda', 'model' => 'Civic Turbo', 'plate_number' => 'B 5678 XYZ', 'rental_rate_per_day' => 750000]);
        Car::create(['brand' => 'Mitsubishi', 'model' => 'Xpander Cross', 'plate_number' => 'D 9999 JKT', 'rental_rate_per_day' => 450000]);
    }
}