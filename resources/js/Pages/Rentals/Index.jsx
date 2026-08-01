import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head, Link, usePage } from '@inertiajs/react';
import { FaCarSide } from 'react-icons/fa6';
import {
    HiClipboardDocumentList,
    HiArrowPath,
    HiCheckCircle,
    HiClock
} from 'react-icons/hi2';

export default function Index({ auth, rentals = [] }) {
    const { flash = {} } = usePage().props;

    return (
        <AuthenticatedLayout
            user={auth.user}
            header={<h2 className="font-semibold text-xl text-gray-800 leading-tight">Riwayat Seluruh Transaksi Sewa</h2>}
        >
            <Head title="Riwayat Sewa" />

            <div className="py-8 max-w-7xl mx-auto sm:px-6 lg:px-8 space-y-6">

                {flash?.message && (
                    <div className="p-4 bg-green-100 border border-green-400 text-green-700 rounded-lg">
                        {flash.message}
                    </div>
                )}

                <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-4">
                    <div>
                        <h3 className="text-xl font-bold text-gray-900 flex items-center gap-2">
                            <HiClipboardDocumentList className="w-6 h-6 text-blue-600" />
                            Riwayat Data Mobil Yang Disewa
                        </h3>
                        <p className="text-sm text-gray-500 mt-1">
                            Memuat seluruh rekam jejak penyewaan mobil Anda, baik yang <strong>sedang disewa aktif</strong> maupun yang <strong>sudah selesai dikembalikan</strong>.
                        </p>
                    </div>

                    <Link
                        href={route('rentals.return-view')}
                        className="bg-blue-600 text-white text-sm font-medium py-2.5 px-4 rounded-xl hover:bg-blue-700 transition flex items-center justify-center gap-2 shadow-md shadow-blue-600/20 whitespace-nowrap"
                    >
                        <HiArrowPath className="w-4 h-4" />
                        Pengembalian Mobil
                    </Link>
                </div>

                <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
                    <div className="overflow-x-auto">
                        <table className="w-full text-left border-collapse">
                            <thead>
                                <tr className="bg-gray-50/80 border-b border-gray-100 text-xs font-bold text-gray-500 uppercase tracking-wider">
                                    <th className="p-4 pl-6 text-center w-12">No</th>
                                    <th className="p-4">Mobil</th>
                                    <th className="p-4 whitespace-nowrap">Nomor Plat</th>
                                    <th className="p-4 whitespace-nowrap">Tanggal Mulai</th>
                                    <th className="p-4 whitespace-nowrap">Tanggal Selesai</th>
                                    <th className="p-4 whitespace-nowrap">Tarif / Hari</th>
                                    <th className="p-4 whitespace-nowrap">Total Biaya</th>
                                    <th className="p-4 whitespace-nowrap">Status</th>
                                    <th className="p-4 pr-6 text-center whitespace-nowrap">Aksi / Ket.</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-gray-100 text-sm">
                                {!rentals || rentals.length === 0 ? (
                                    <tr>
                                        <td colSpan="9" className="text-center py-12 text-gray-500">
                                            Belum ada riwayat transaksi sewa mobil.
                                        </td>
                                    </tr>
                                ) : (
                                    rentals.map((rental, index) => (
                                        <tr key={rental.id} className="hover:bg-gray-50/80 transition">
                                            <td className="p-4 pl-6 text-center font-medium text-gray-400">{index + 1}</td>
                                            
                                            <td className="p-4 whitespace-nowrap">
                                                <div className="flex items-center gap-3">
                                                    <div>
                                                        <span className="font-bold text-gray-900 block leading-snug">
                                                            {rental.car?.brand}
                                                        </span>
                                                        <span className="text-xs text-gray-500 font-medium block">
                                                            {rental.car?.model}
                                                        </span>
                                                    </div>
                                                </div>
                                            </td>

                                            <td className="p-4 whitespace-nowrap">
                                                <span className="inline-block bg-blue-50 font-mono text-xs font-bold text-blue-700 px-3 py-1.5 rounded-lg border border-blue-100 whitespace-nowrap shadow-xs">
                                                    {rental.car?.plate_number}
                                                </span>
                                            </td>

                                            <td className="p-4 whitespace-nowrap font-medium text-gray-700">
                                                {rental.start_date}
                                            </td>

                                            <td className="p-4 whitespace-nowrap font-medium text-gray-700">
                                                {rental.end_date}
                                            </td>

                                            <td className="p-4 whitespace-nowrap font-semibold text-gray-800">
                                                Rp {Number(rental.car?.rental_rate_per_day || 0).toLocaleString('id-ID')}
                                            </td>

                                            <td className="p-4 whitespace-nowrap font-bold text-blue-600">
                                                {rental.status === 'returned' && rental.total_cost ? (
                                                    <span>Rp {Number(rental.total_cost).toLocaleString('id-ID')}</span>
                                                ) : (
                                                    <span className="text-xs text-gray-400 font-normal italic">Belum Dikembalikan</span>
                                                )}
                                            </td>

                                            <td className="p-4 whitespace-nowrap">
                                                {rental.status === 'rented' ? (
                                                    <span className="bg-amber-100/80 text-amber-800 border border-amber-200 text-xs font-bold px-3 py-1.5 rounded-full inline-flex items-center gap-1.5">
                                                        <HiClock className="w-3.5 h-3.5 text-amber-600" />
                                                        Sedang Disewa
                                                    </span>
                                                ) : (
                                                    <span className="bg-emerald-100/80 text-emerald-800 border border-emerald-200 text-xs font-bold px-3 py-1.5 rounded-full inline-flex items-center gap-1.5">
                                                        <HiCheckCircle className="w-3.5 h-3.5 text-emerald-600" />
                                                        Selesai
                                                    </span>
                                                )}
                                            </td>

                                            <td className="p-4 pr-6 text-center whitespace-nowrap">
                                                {rental.status === 'rented' ? (
                                                    <Link
                                                        href={route('rentals.return-view')}
                                                        className="inline-flex items-center gap-1.5 text-xs font-bold text-blue-600 hover:text-blue-800 bg-blue-50 hover:bg-blue-100 border border-blue-200 px-3.5 py-1.5 rounded-xl transition shadow-xs"
                                                    >
                                                        <HiArrowPath className="w-3.5 h-3.5" />
                                                        Kembalikan
                                                    </Link>
                                                ) : (
                                                    <span className="text-xs text-gray-400 font-medium">
                                                        Lunas
                                                    </span>
                                                )}
                                            </td>
                                        </tr>
                                    ))
                                )}
                            </tbody>
                        </table>
                    </div>
                </div>

            </div>
        </AuthenticatedLayout>
    );
}