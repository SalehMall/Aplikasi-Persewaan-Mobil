import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head, useForm, router, usePage } from '@inertiajs/react';
import { useState } from 'react';
import { FaCarSide } from 'react-icons/fa6';
import {
    HiMagnifyingGlass,
    HiCalendar,
    HiCheckCircle,
    HiXMark,
    HiTag,
    HiSparkles,
    HiCalculator,
    HiArrowPath
} from 'react-icons/hi2';

export default function Rent({ auth, cars = [], filters = {} }) {
    const { flash = {}, errors = {} } = usePage().props;
    const [search, setSearch] = useState(filters.search || '');
    const [startDate, setStartDate] = useState(filters.start_date || '');
    const [endDate, setEndDate] = useState(filters.end_date || '');

    const [selectedCar, setSelectedCar] = useState(null);

    const rentalForm = useForm({
        car_id: '',
        start_date: '',
        end_date: '',
    });

    const handleFilterAvailableCars = (e) => {
        e.preventDefault();
        router.get(
            route('cars.rent'),
            {
                search,
                start_date: startDate,
                end_date: endDate,
            },
            { preserveState: true }
        );
    };

    const handleResetFilter = () => {
        setSearch('');
        setStartDate('');
        setEndDate('');
        router.get(route('cars.rent'));
    };

    const handleOpenBookingModal = (car) => {
        rentalForm.clearErrors();
        rentalForm.setData({
            car_id: car.id,
            start_date: startDate || '',
            end_date: endDate || '',
        });
        setSelectedCar(car);
    };

    const handleConfirmBooking = (e) => {
        e.preventDefault();
        rentalForm.post(route('rentals.store'), {
            onSuccess: () => {
                setSelectedCar(null);
                rentalForm.reset();
            },
        });
    };

    const calculateEstimate = () => {
        const s = rentalForm.data.start_date || startDate;
        const e = rentalForm.data.end_date || endDate;

        if (!s || !e || !selectedCar) return { days: 0, total: 0 };
        const start = new Date(s);
        const end = new Date(e);
        const diffTime = Math.abs(end - start);
        const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24)) + 1;
        const days = diffDays > 0 ? diffDays : 1;
        const total = days * Number(selectedCar.rental_rate_per_day);
        return { days, total };
    };

    const estimate = calculateEstimate();

    return (
        <AuthenticatedLayout
            user={auth.user}
            header={<h2 className="font-semibold text-xl text-gray-800 leading-tight">Sewa & Peminjaman Mobil</h2>}
        >
            <Head title="Sewa Mobil" />

            <div className="py-8 max-w-7xl mx-auto sm:px-6 lg:px-8 space-y-6">

                {flash?.message && (
                    <div className="p-4 bg-green-100 border border-green-400 text-green-700 rounded-lg">
                        {flash.message}
                    </div>
                )}

                <div className="bg-white p-6 shadow-sm rounded-3xl border border-gray-100 space-y-4">
                    <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2 text-blue-900 font-bold text-lg">
                            <HiCalendar className="w-6 h-6 text-blue-600" />
                            <h3>Cari & Filter Ketersediaan Mobil</h3>
                        </div>

                        {(search || startDate || endDate) && (
                            <button
                                type="button"
                                onClick={handleResetFilter}
                                className="text-xs font-semibold text-gray-500 hover:text-blue-600 flex items-center gap-1 bg-gray-100 hover:bg-blue-50 px-3 py-1.5 rounded-lg transition"
                                title="Reset semua filter"
                            >
                                <HiArrowPath className="w-4 h-4" />
                                <span>Reset Filter</span>
                            </button>
                        )}
                    </div>

                    <form onSubmit={handleFilterAvailableCars} className="grid grid-cols-1 md:grid-cols-4 gap-4 items-end">
                        <div>
                            <label className="block text-xs font-bold text-gray-700 mb-1">Cari Merek / Model</label>
                            <div className="relative">
                                <HiMagnifyingGlass className="w-5 h-5 absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                                <input
                                    type="text"
                                    placeholder="Contoh: Fortuner, Veloz..."
                                    className="w-full pl-10 border-gray-300 rounded-xl text-sm focus:ring-blue-500 focus:border-blue-500 py-2.5"
                                    value={search}
                                    onChange={(e) => setSearch(e.target.value)}
                                />
                            </div>
                        </div>

                        <div>
                            <label className="block text-xs font-bold text-gray-700 mb-1">Tanggal Mulai (Opsional)</label>
                            <input
                                type="date"
                                className="w-full border-gray-300 rounded-xl text-sm focus:ring-blue-500 focus:border-blue-500 py-2.5"
                                value={startDate}
                                onChange={(e) => setStartDate(e.target.value)}
                            />
                        </div>

                        <div>
                            <label className="block text-xs font-bold text-gray-700 mb-1">Tanggal Selesai (Opsional)</label>
                            <input
                                type="date"
                                className="w-full border-gray-300 rounded-xl text-sm focus:ring-blue-500 focus:border-blue-500 py-2.5"
                                value={endDate}
                                onChange={(e) => setEndDate(e.target.value)}
                            />
                        </div>

                        <div className="flex gap-2">
                            <button
                                type="submit"
                                className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-2.5 px-4 rounded-xl transition shadow-md shadow-blue-600/20 text-sm flex items-center justify-center gap-2 h-[42px]"
                            >
                                <HiSparkles className="w-4 h-4" />
                                Cari Mobil
                            </button>

                            <button
                                type="button"
                                onClick={handleResetFilter}
                                className="bg-gray-100 hover:bg-gray-200 text-gray-700 font-bold p-2.5 rounded-xl transition text-sm flex items-center justify-center h-[42px] w-[42px] shrink-0"
                                title="Refresh / Reset Filter"
                            >
                                <HiArrowPath className="w-5 h-5 text-gray-600" />
                            </button>
                        </div>
                    </form>
                </div>

                {filters.start_date && filters.end_date && (
                    <div className="bg-blue-50 border border-blue-200 text-blue-800 p-4 rounded-2xl flex items-center justify-between text-sm">
                        <span>
                            Menampilkan mobil yang <strong>TERSEDIA & BEBAS BENTROK</strong> untuk periode: <strong>{filters.start_date}</strong> s/d <strong>{filters.end_date}</strong>
                        </span>
                        <span className="bg-blue-600 text-white font-bold text-xs px-3 py-1 rounded-full">
                            {cars.length} Mobil Siap Disewa
                        </span>
                    </div>
                )}

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    {!cars || cars.length === 0 ? (
                        <div className="col-span-3 text-center py-12 bg-white rounded-3xl text-gray-500 border border-gray-100 shadow-sm">
                            Tidak ada mobil yang sesuai dengan pencarian Anda. Silakan coba pencarian lain.
                        </div>
                    ) : (
                        cars.map((car) => (
                            <div
                                key={car.id}
                                className="bg-white p-6 rounded-3xl shadow-sm border border-gray-100 flex flex-col justify-between hover:shadow-xl transition-all duration-300 group"
                            >
                                <div>
                                    <div className="flex justify-between items-center mb-4">
                                        <span className="bg-emerald-50 text-emerald-700 border border-emerald-100 text-xs font-bold px-3 py-1 rounded-full flex items-center gap-1">
                                            <HiCheckCircle className="w-3.5 h-3.5" /> Ready Sewa
                                        </span>
                                        <span className="bg-blue-50 text-blue-700 font-mono text-xs font-bold px-3 py-1.5 rounded-lg border border-blue-100">
                                            {car.plate_number}
                                        </span>
                                    </div>

                                    <div className="flex items-center gap-3 my-2 p-3 bg-blue-50/50 rounded-2xl border border-blue-100/50">
                                        <div className="p-3 bg-blue-600 text-white rounded-xl shadow-xs">
                                            <FaCarSide className="w-6 h-6" />
                                        </div>
                                        <div>
                                            <h4 className="text-xl font-bold text-gray-900 leading-tight">{car.brand}</h4>
                                            <p className="text-sm font-medium text-gray-500">{car.model}</p>
                                        </div>
                                    </div>

                                    <div className="mt-4 pt-3 border-t border-gray-100 flex items-center justify-between">
                                        <span className="text-xs text-gray-500 flex items-center gap-1">
                                            <HiTag className="w-4 h-4 text-blue-500" /> Tarif Sewa
                                        </span>
                                        <div>
                                            <span className="text-lg font-extrabold text-blue-600">
                                                Rp {Number(car.rental_rate_per_day).toLocaleString('id-ID')}
                                            </span>
                                            <span className="text-xs text-gray-400"> / hari</span>
                                        </div>
                                    </div>
                                </div>

                                <button
                                    onClick={() => handleOpenBookingModal(car)}
                                    className="mt-6 w-full bg-emerald-600 hover:bg-emerald-700 text-white font-bold py-3 rounded-2xl transition shadow-md shadow-emerald-600/20 flex items-center justify-center gap-2"
                                >
                                    <HiCheckCircle className="w-5 h-5" />
                                    Sewa Mobil Ini
                                </button>
                            </div>
                        ))
                    )}
                </div>

                {selectedCar && (
                    <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4 z-50">
                        <div className="bg-white p-6 rounded-3xl max-w-md w-full shadow-2xl space-y-4">
                            <div className="flex justify-between items-center border-b pb-3">
                                <div>
                                    <h3 className="text-lg font-bold text-gray-900">Konfirmasi Penyewaan Mobil</h3>
                                    <p className="text-xs text-gray-500">Rincian pesanan sewa Anda</p>
                                </div>
                                <button
                                    onClick={() => setSelectedCar(null)}
                                    className="text-gray-400 hover:text-gray-600 font-bold"
                                >
                                    <HiXMark className="w-6 h-6" />
                                </button>
                            </div>

                            {(rentalForm.errors.booking_error || errors?.booking_error) && (
                                <div className="p-3 bg-red-100 border border-red-300 text-red-700 text-xs rounded-xl font-bold flex items-center gap-2">
                                    <span>⚠️</span>
                                    <span>{rentalForm.errors.booking_error || errors?.booking_error}</span>
                                </div>
                            )}

                            <div className="bg-blue-50 border border-blue-100 p-4 rounded-2xl space-y-2 text-xs text-gray-700">
                                <div className="flex justify-between">
                                    <span>Mobil Dikelola:</span>
                                    <span className="font-bold text-gray-900">{selectedCar.brand} {selectedCar.model}</span>
                                </div>
                                <div className="flex justify-between">
                                    <span>Nomor Plat:</span>
                                    <span className="font-mono font-bold text-blue-700">{selectedCar.plate_number}</span>
                                </div>
                            </div>

                            <div className="space-y-3 pt-1">
                                <div>
                                    <label className="block text-xs font-bold text-gray-700 mb-1">Tanggal Mulai Sewa</label>
                                    <input
                                        type="date"
                                        className="w-full border-gray-300 rounded-xl text-sm"
                                        value={rentalForm.data.start_date}
                                        onChange={(e) => {
                                            rentalForm.setData('start_date', e.target.value);
                                            setStartDate(e.target.value);
                                        }}
                                        required
                                    />
                                    {rentalForm.errors.start_date && <span className="text-xs text-red-500">{rentalForm.errors.start_date}</span>}
                                </div>

                                <div>
                                    <label className="block text-xs font-bold text-gray-700 mb-1">Tanggal Selesai Sewa</label>
                                    <input
                                        type="date"
                                        className="w-full border-gray-300 rounded-xl text-sm"
                                        value={rentalForm.data.end_date}
                                        onChange={(e) => {
                                            rentalForm.setData('end_date', e.target.value);
                                            setEndDate(e.target.value);
                                        }}
                                        required
                                    />
                                    {rentalForm.errors.end_date && <span className="text-xs text-red-500">{rentalForm.errors.end_date}</span>}
                                </div>
                            </div>

                            {rentalForm.data.start_date && rentalForm.data.end_date && (
                                <div className="bg-gray-50 border border-gray-200 p-3 rounded-xl space-y-1 text-xs text-gray-700">
                                    <div className="flex justify-between">
                                        <span>Estimasi Durasi:</span>
                                        <span className="font-bold text-blue-700">{estimate.days} Hari</span>
                                    </div>
                                    <div className="flex justify-between items-center text-sm pt-1 border-t">
                                        <span className="font-bold text-gray-900 flex items-center gap-1">
                                            <HiCalculator className="w-4 h-4 text-blue-600" /> Total Estimasi:
                                        </span>
                                        <span className="font-black text-blue-700 text-base">
                                            Rp {estimate.total.toLocaleString('id-ID')}
                                        </span>
                                    </div>
                                </div>
                            )}

                            <form onSubmit={handleConfirmBooking} className="flex gap-3 pt-2">
                                <button
                                    type="button"
                                    onClick={() => setSelectedCar(null)}
                                    className="w-1/2 border border-gray-300 text-gray-700 py-3 rounded-xl text-sm font-medium hover:bg-gray-50"
                                >
                                    Batal
                                </button>
                                <button
                                    type="submit"
                                    disabled={rentalForm.processing}
                                    className="w-1/2 bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 rounded-xl text-sm transition shadow-md shadow-blue-600/20"
                                >
                                    Konfirmasi & Sewa
                                </button>
                            </form>
                        </div>
                    </div>
                )}

            </div>
        </AuthenticatedLayout>
    );
}