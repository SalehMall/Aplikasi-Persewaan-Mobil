<?php

use App\Http\Controllers\CarController;
use App\Http\Controllers\ProfileController;
use App\Http\Controllers\RentalController;
use Illuminate\Support\Facades\Route;
use Inertia\Inertia;

Route::get('/', function () {
    return Inertia::render('Welcome', [
        'cars' => \App\Models\Car::latest()->take(3)->get(),
        'canLogin' => Route::has('login'),
        'canRegister' => Route::has('register'),
    ]);
});

Route::middleware(['auth', 'verified'])->group(function () {
    
    Route::get('/rent-car', [CarController::class, 'index'])->name('cars.rent');
    Route::get('/cars-data', [CarController::class, 'masterData'])->name('cars.data');
    Route::post('/cars-data', [CarController::class, 'store'])->name('cars.store');
    Route::get('/cars', function () {
        return redirect()->route('cars.rent');
    })->name('cars.index');

    Route::get('/my-rentals', [RentalController::class, 'index'])->name('rentals.index');
    Route::post('/rentals', [RentalController::class, 'store'])->name('rentals.store');

    Route::get('/return-car', [RentalController::class, 'returnView'])->name('rentals.return-view');
    Route::post('/return-car', [RentalController::class, 'returnCar'])->name('rentals.return');


    Route::get('/profile', [ProfileController::class, 'edit'])->name('profile.edit');
    Route::patch('/profile', [ProfileController::class, 'update'])->name('profile.update');
    Route::delete('/profile', [ProfileController::class, 'destroy'])->name('profile.destroy');
});

require __DIR__.'/auth.php';