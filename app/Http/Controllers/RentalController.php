<?php

namespace App\Http\Controllers;

use App\Models\Car;
use App\Models\Rental;
use Carbon\Carbon;
use Illuminate\Http\Request;
use Inertia\Inertia;

class RentalController extends Controller
{
    
public function index()
{
    $myRentals = Rental::with('car')
        ->where('user_id', auth()->id()) 
        ->latest()
        ->get();

    return Inertia::render('Rentals/Index', [
        'rentals' => $myRentals
    ]);
}

    // Proses Peminjaman Mobil
    public function store(Request $request)
    {
        $request->validate([
            'car_id'     => 'required|exists:cars,id',
            'start_date' => 'required|date',
            'end_date'   => 'required|date|after_or_equal:start_date',
        ], [
            'car_id.required'         => 'Silakan pilih mobil yang akan disewa.',
            'start_date.required'     => 'Tanggal mulai sewa wajib diisi.',
            'end_date.required'       => 'Tanggal selesai sewa wajib diisi.',
            'end_date.after_or_equal' => 'Tanggal selesai harus sama atau setelah tanggal mulai.',
        ]);

        // Cek Bentrok Tanggal (Overlapping Check Matematika Presisi)
        // Bentrok jika: (start_date <= requested_end) AND (end_date >= requested_start)
        $isOverlap = Rental::where('car_id', $request->car_id)
            ->where('status', 'rented')
            ->where('start_date', '<=', $request->end_date)
            ->where('end_date', '>=', $request->start_date)
            ->exists();

        if ($isOverlap) {
            return redirect()->back()->withErrors([
                'booking_error' => 'Maaf, mobil ini sudah dipesan/disewa pada rentang tanggal tersebut!'
            ]);
        }

        Rental::create([
            'user_id'    => auth()->id(),
            'car_id'     => $request->car_id,
            'start_date' => $request->start_date,
            'end_date'   => $request->end_date,
            'status'     => 'rented'
        ]);

        return redirect()->route('rentals.index')->with('message', 'Mobil berhasil dipesan!');
    }

    // Tampilan Halaman Pengembalian Mobil
    public function returnView()
    {
        return Inertia::render('Rentals/Return');
    }

    // Proses Pengembalian Mobil & Hitung Biaya
    public function returnCar(Request $request)
    {
        $request->validate([
            'plate_number' => 'required|string'
        ], [
            'plate_number.required' => 'Nomor plat mobil wajib diisi.'
        ]);

        $plateNumber = trim($request->plate_number);

        // Cari mobil berdasarkan Plat
        $car = Car::where('plate_number', $plateNumber)->first();

        if (!$car) {
            return redirect()->back()->withErrors([
                'plate_number' => 'Nomor plat mobil tidak ditemukan di sistem.'
            ]);
        }

        // Cari peminjaman aktif milik user yang sedang login
        $rental = Rental::where('car_id', $car->id)
            ->where('user_id', auth()->id())
            ->where('status', 'rented')
            ->first();

        if (!$rental) {
            return redirect()->back()->withErrors([
                'plate_number' => 'Mobil dengan nomor plat ini tidak dalam status Anda sewa.'
            ]);
        }

        $startDate = Carbon::parse($rental->start_date);
        $endDate   = Carbon::parse($rental->end_date);
        
        $totalDays = max(1, $startDate->diffInDays($endDate) + 1);
        $totalCost = $totalDays * $car->rental_rate_per_day;

        $rental->update([
            'status'      => 'returned',
            'total_days'  => $totalDays,
            'total_cost'  => $totalCost,
            'returned_at' => now(),
        ]);

        return redirect()->back()->with('success_return', [
            'car_brand'   => $car->brand,
            'car_model'   => $car->model,
            'car_name'    => $car->brand . ' ' . $car->model,
            'plate'       => $car->plate_number,
            'start_date'  => $rental->start_date,
            'end_date'    => $rental->end_date,
            'days'        => $totalDays,
            'total_days'  => $totalDays,
            'rate'        => $car->rental_rate_per_day,
            'daily_rate'  => $car->rental_rate_per_day,
            'total_cost'  => $totalCost
        ]);
    }
}