import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head, useForm, usePage } from '@inertiajs/react';
import { useState } from 'react';
import { FaCarSide } from 'react-icons/fa6';
import { HiPlus, HiXMark } from 'react-icons/hi2';

export default function Data({ auth, cars = [] }) {
    const { flash = {} } = usePage().props;
    const [isAddCarModalOpen, setIsAddCarModalOpen] = useState(false);

    // Form Tambah Mobil Baru
    const carForm = useForm({
        brand: '',
        model: '',
        plate_number: '',
        rental_rate_per_day: '',
    });

    const handleAddCar = (e) => {
        e.preventDefault();
        carForm.post(route('cars.store'), {
            onSuccess: () => {
                carForm.reset();
                setIsAddCarModalOpen(false);
            },
        });
    };

    return (
        <AuthenticatedLayout
            user={auth.user}
            header={<h2 className="font-semibold text-xl text-gray-800 leading-tight">Master Data Armada Mobil</h2>}
        >
            <Head title="Data Mobil" />

            <div className="py-8 max-w-7xl mx-auto sm:px-6 lg:px-8 space-y-6">

                {flash?.message && (
                    <div className="p-4 bg-green-100 border border-green-400 text-green-700 rounded-lg">
                        {flash.message}
                    </div>
                )}

                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 bg-white p-6 rounded-2xl border border-gray-100 shadow-sm">
                    <div>
                        <h3 className="text-xl font-bold text-gray-900">Data Mobil Terdaftar</h3>
                        <p className="text-sm text-gray-500">Kelola seluruh daftar armada mobil yang dimiliki sistem.</p>
                    </div>

                    <button
                        onClick={() => {
                            carForm.clearErrors();
                            setIsAddCarModalOpen(true);
                        }}
                        className="bg-blue-600 text-white font-medium py-2.5 px-5 rounded-xl hover:bg-blue-700 transition flex items-center justify-center gap-2 shadow-md shadow-blue-600/20"
                    >
                        <HiPlus className="w-5 h-5" />
                        Tambah Mobil Baru
                    </button>
                </div>

                <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
                    <div className="overflow-x-auto">
                        <table className="w-full text-left border-collapse">
                            <thead>
                                <tr className="bg-gray-50 border-b border-gray-100 text-xs font-bold text-gray-500 uppercase tracking-wider">
                                    <th className="p-4 pl-6">No</th>
                                    <th className="p-4">Merek Mobil</th>
                                    <th className="p-4">Model Mobil</th>
                                    <th className="p-4">Nomor Plat</th>
                                    <th className="p-4 pr-6">Tarif Sewa / Hari</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-gray-100 text-sm">
                                {cars.length === 0 ? (
                                    <tr>
                                        <td colSpan="5" className="text-center py-12 text-gray-500">
                                            Belum ada data mobil yang terdaftar. Silakan tambah mobil baru.
                                        </td>
                                    </tr>
                                ) : (
                                    cars.map((car, index) => (
                                        <tr key={car.id} className="hover:bg-gray-50/80 transition">
                                            <td className="p-4 pl-6 font-medium text-gray-400">{index + 1}</td>
                                            <td className="p-4 font-bold text-gray-900 flex items-center gap-2">
                                                <FaCarSide className="w-5 h-5 text-blue-500 shrink-0" />
                                                {car.brand}
                                            </td>
                                            <td className="p-4 text-gray-700 font-medium">{car.model}</td>
                                            <td className="p-4 font-mono text-xs font-bold text-blue-600">
                                                <span className="bg-blue-50 px-2.5 py-1 rounded-md border border-blue-100">
                                                    {car.plate_number}
                                                </span>
                                            </td>
                                            <td className="p-4 pr-6 font-bold text-emerald-600">
                                                Rp {Number(car.rental_rate_per_day).toLocaleString('id-ID')}
                                            </td>
                                        </tr>
                                    ))
                                )}
                            </tbody>
                        </table>
                    </div>
                </div>

                {/* POPUP FORM TAMBAH MOBIL */}
                {isAddCarModalOpen && (
                    <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4 z-50">
                        <div className="bg-white p-6 rounded-2xl max-w-lg w-full shadow-2xl">
                            <div className="flex justify-between items-center mb-4 border-b pb-3">
                                <h3 className="text-xl font-bold text-gray-900">Tambah Mobil Baru</h3>
                                <button
                                    onClick={() => setIsAddCarModalOpen(false)}
                                    className="text-gray-400 hover:text-gray-600 font-bold text-lg"
                                >
                                    <HiXMark className="w-6 h-6" />
                                </button>
                            </div>

                            <form onSubmit={handleAddCar} className="space-y-4">
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">Merek Mobil</label>
                                    <input
                                        type="text"
                                        placeholder="Contoh: Toyota"
                                        className="w-full border-gray-300 rounded-lg text-sm"
                                        value={carForm.data.brand}
                                        onChange={(e) => carForm.setData('brand', e.target.value)}
                                        required
                                    />
                                    {carForm.errors.brand && <span className="text-xs text-red-500">{carForm.errors.brand}</span>}
                                </div>

                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">Model Mobil</label>
                                    <input
                                        type="text"
                                        placeholder="Contoh: Avanza Veloz"
                                        className="w-full border-gray-300 rounded-lg text-sm"
                                        value={carForm.data.model}
                                        onChange={(e) => carForm.setData('model', e.target.value)}
                                        required
                                    />
                                    {carForm.errors.model && <span className="text-xs text-red-500">{carForm.errors.model}</span>}
                                </div>

                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">Nomor Plat Mobil</label>
                                    <input
                                        type="text"
                                        placeholder="Contoh: B 1234 ABC"
                                        className="w-full border-gray-300 rounded-lg text-sm uppercase font-mono"
                                        value={carForm.data.plate_number}
                                        onChange={(e) => carForm.setData('plate_number', e.target.value)}
                                        required
                                    />
                                    {carForm.errors.plate_number && <span className="text-xs text-red-500">{carForm.errors.plate_number}</span>}
                                </div>

                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">Tarif Sewa Per Hari (Rp)</label>
                                    <input
                                        type="number"
                                        placeholder="Contoh: 350000"
                                        className="w-full border-gray-300 rounded-lg text-sm"
                                        value={carForm.data.rental_rate_per_day}
                                        onChange={(e) => carForm.setData('rental_rate_per_day', e.target.value)}
                                        required
                                    />
                                    {carForm.errors.rental_rate_per_day && <span className="text-xs text-red-500">{carForm.errors.rental_rate_per_day}</span>}
                                </div>

                                <div className="flex gap-3 pt-4 border-t">
                                    <button
                                        type="button"
                                        onClick={() => setIsAddCarModalOpen(false)}
                                        className="w-1/2 border border-gray-300 text-gray-700 py-2.5 rounded-lg text-sm font-medium hover:bg-gray-50"
                                    >
                                        Batal
                                    </button>
                                    <button
                                        type="submit"
                                        disabled={carForm.processing}
                                        className="w-1/2 bg-blue-600 text-white py-2.5 rounded-lg text-sm font-medium hover:bg-blue-700 transition"
                                    >
                                        Simpan Mobil
                                    </button>
                                </div>
                            </form>
                        </div>
                    </div>
                )}

            </div>
        </AuthenticatedLayout>
    );
}