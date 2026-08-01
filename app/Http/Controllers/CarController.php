<?php

namespace App\Http\Controllers;

use App\Models\Car;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;
use Illuminate\Http\RedirectResponse;

class CarController extends Controller
{
    /**
     * Halaman Sewa Mobil (Katalog & Peminjaman)
     */
    public function index(Request $request): Response
{
    $query = Car::query();

    if ($request->filled('search')) {
        $search = $request->search;
        $query->where(function ($q) use ($search) {
            $q->where('brand', 'like', "%{$search}%")
              ->orWhere('model', 'like', "%{$search}%");
        });
    }

    if ($request->filled('start_date') && $request->filled('end_date')) {
        $startDate = $request->start_date;
        $endDate   = $request->end_date;

        $query->whereDoesntHave('rentals', function ($q) use ($startDate, $endDate) {
            $q->where('status', 'rented')
              ->where('start_date', '<=', $endDate)
              ->where('end_date', '>=', $startDate);
        });
    }

    return Inertia::render('Cars/Rent', [
        'cars'    => $query->latest()->get(),
        'filters' => $request->only(['search', 'start_date', 'end_date']),
    ]);
}

    /**
     * Halaman Data Mobil
     */
    public function masterData(): Response
    {
        return Inertia::render('Cars/Data', [
            'cars' => Car::latest()->get(),
        ]);
    }

    /**
     * Menyimpan Data Mobil Baru
     */
    public function store(Request $request): RedirectResponse
    {
        $validated = $request->validate([
            'brand'               => 'required|string|max:255',
            'model'               => 'required|string|max:255',
            'plate_number'        => 'required|string|max:20|unique:cars,plate_number',
            'rental_rate_per_day' => 'required|numeric|min:10000',
        ], [
            'brand.required'               => 'Merek mobil wajib diisi.',
            'model.required'               => 'Model mobil wajib diisi.',
            'plate_number.required'        => 'Nomor plat mobil wajib diisi.',
            'plate_number.unique'          => 'Nomor plat mobil ini sudah terdaftar di sistem.',
            'rental_rate_per_day.required' => 'Tarif sewa per hari wajib diisi.',
            'rental_rate_per_day.numeric'  => 'Tarif sewa harus berupa angka.',
            'rental_rate_per_day.min'      => 'Tarif sewa minimal Rp 10.000.',
        ]);

        Car::create($validated);

        return redirect()->back()->with('message', 'Mobil baru berhasil ditambahkan ke dalam sistem!');
    }
}