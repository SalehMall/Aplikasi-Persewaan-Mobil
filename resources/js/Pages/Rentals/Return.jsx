import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head, useForm, usePage } from '@inertiajs/react';

export default function Return({ auth }) {
    const { flash = {}, errors = {} } = usePage().props;

    const { data, setData, post, processing } = useForm({
        plate_number: '',
    });

    const handleSubmit = (e) => {
        e.preventDefault();
        post(route('rentals.return'));
    };

    return (
        <AuthenticatedLayout
            user={auth.user}
            header={<h2 className="font-semibold text-xl text-gray-800 leading-tight">Pengembalian Mobil</h2>}
        >
            <Head title="Pengembalian Mobil" />

            <div className="py-8 max-w-xl mx-auto sm:px-6 lg:px-8">
                <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
                    <h3 className="text-lg font-bold text-gray-900 mb-2">Form Pengembalian Mobil</h3>
                    <p className="text-sm text-gray-500 mb-6">
                        Masukkan nomor plat mobil yang sedang Anda sewa untuk memproses pengembalian dan menghitung total biaya sewa.
                    </p>

                    {errors?.plate_number && (
                        <div className="p-3 mb-4 bg-red-100 border border-red-300 text-red-700 text-sm rounded-lg">
                            {errors.plate_number}
                        </div>
                    )}

                    <form onSubmit={handleSubmit} className="space-y-4">
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">Nomor Plat Mobil</label>
                            <input
                                type="text"
                                placeholder="Contoh: B 1234 ABC"
                                className="w-full border-gray-300 rounded-lg text-sm font-mono uppercase focus:ring-blue-500 focus:border-blue-500"
                                value={data.plate_number}
                                onChange={(e) => setData('plate_number', e.target.value)}
                                required
                            />
                        </div>

                        <button
                            type="submit"
                            disabled={processing}
                            className="w-full bg-blue-600 text-white font-medium py-2.5 rounded-lg hover:bg-blue-700 transition"
                        >
                            Proses Pengembalian
                        </button>
                    </form>

                    {flash?.success_return && (
                        <div className="mt-8 border-t-2 border-dashed border-gray-200 pt-6">
                            <div className="bg-blue-50 border border-blue-200 p-5 rounded-xl space-y-3">
                                <div className="flex justify-between items-center border-b border-blue-200 pb-2">
                                    <h4 className="font-bold text-blue-900">Rincian Pengembalian Sukses</h4>
                                    <span className="bg-green-600 text-white text-xs font-bold px-2.5 py-0.5 rounded">LUNAS / SELESAI</span>
                                </div>

                                <div className="text-sm space-y-1.5 text-gray-700">
                                    <div className="flex justify-between">
                                        <span>Mobil:</span>
                                        <span className="font-semibold text-gray-900">{flash.success_return.car_brand} {flash.success_return.car_model}</span>
                                    </div>
                                    <div className="flex justify-between">
                                        <span>Nomor Plat:</span>
                                        <span className="font-mono font-semibold text-gray-900">{flash.success_return.plate}</span>
                                    </div>
                                    <div className="flex justify-between">
                                        <span>Periode Sewa:</span>
                                        <span className="font-medium text-gray-900">{flash.success_return.start_date} s/d {flash.success_return.end_date}</span>
                                    </div>
                                    <div className="flex justify-between">
                                        <span>Durasi Terhitung:</span>
                                        <span className="font-bold text-blue-700">{flash.success_return.total_days} Hari</span>
                                    </div>
                                    <div className="flex justify-between">
                                        <span>Tarif Harian:</span>
                                        <span>Rp {Number(flash.success_return.daily_rate).toLocaleString('id-ID')}</span>
                                    </div>
                                </div>

                                <div className="border-t border-blue-200 pt-3 flex justify-between items-center">
                                    <span className="font-bold text-blue-900">Total Biaya Sewa:</span>
                                    <span className="text-xl font-black text-blue-700">
                                        Rp {Number(flash.success_return.total_cost).toLocaleString('id-ID')}
                                    </span>
                                </div>
                            </div>
                        </div>
                    )}

                </div>
            </div>
        </AuthenticatedLayout>
    );
}