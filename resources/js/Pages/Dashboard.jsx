import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head, Link } from '@inertiajs/react';
import { BarChart } from '@mui/x-charts/BarChart';
import { PieChart } from '@mui/x-charts/PieChart';

// Ikon Mobil Biasa (FaCarSide)
import { FaCarSide } from 'react-icons/fa6';
import {
    HiCheckCircle,
    HiClock,
    HiClipboardDocumentList,
    HiIdentification,
    HiPhone,
    HiMapPin,
    HiChartBar,
    HiChartPie,
    HiMagnifyingGlass,
    HiArrowPath,
    HiArrowRight
} from 'react-icons/hi2';

export default function Dashboard({ auth, stats, chartData }) {
    const user = auth.user;

    const pieData = chartData?.car_status || [
        { id: 0, value: 1, label: 'Belum Ada Data', color: '#cbd5e1' }
    ];

    const barMonths = chartData?.monthly_rentals?.months || ['Jan', 'Feb', 'Mar', 'Apr', 'Mei', 'Jun', 'Jul', 'Agu', 'Sep', 'Okt', 'Nov', 'Des'];
    const barValues = chartData?.monthly_rentals?.data || [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0];

    return (
        <AuthenticatedLayout
            user={user}
            header={<h2 className="font-semibold text-xl text-gray-800 leading-tight">Dashboard Overview</h2>}
        >
            <Head title="Dashboard" />

            <div className="py-8 max-w-7xl mx-auto sm:px-6 lg:px-8 space-y-6">

                {/* BANNER PROFIL */}
                <div className="bg-gradient-to-r from-indigo-600 to-blue-600 rounded-2xl p-6 text-white shadow-lg">
                    <h3 className="text-2xl font-bold flex items-center gap-2">
                        Selamat Datang, {user.name}!
                    </h3>
                    <p className="text-indigo-100 text-sm mt-1">Sistem Persewaan Mobil PT Jasamedika Transmedic</p>

                    <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-4 border-t border-indigo-400/40 pt-4 text-xs md:text-sm">
                        <div className="flex items-center gap-2">
                            <HiIdentification className="w-5 h-5 text-indigo-200 shrink-0" />
                            <div>
                                <span className="text-indigo-200 block text-xs">Nomor SIM:</span>
                                <span className="font-mono font-bold text-white">{user.sim_number || '-'}</span>
                            </div>
                        </div>

                        <div className="flex items-center gap-2">
                            <HiPhone className="w-5 h-5 text-indigo-200 shrink-0" />
                            <div>
                                <span className="text-indigo-200 block text-xs">No. Telepon:</span>
                                <span className="font-medium text-white">{user.phone_number || '-'}</span>
                            </div>
                        </div>

                        <div className="flex items-center gap-2">
                            <HiMapPin className="w-5 h-5 text-indigo-200 shrink-0" />
                            <div>
                                <span className="text-indigo-200 block text-xs">Alamat Domisili:</span>
                                <span className="font-medium text-white truncate block">{user.address || '-'}</span>
                            </div>
                        </div>
                    </div>
                </div>


                {/* TOMBOL AKSI CEPAT */}
                <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm">
                    <h4 className="font-bold text-gray-900 text-lg mb-4">Aksi Cepat</h4>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                        <Link
                            href={route('cars.rent')}
                            className="p-4 rounded-xl border border-indigo-100 bg-indigo-50/50 hover:bg-indigo-100/60 transition group flex flex-col justify-between"
                        >
                            <div>
                                <div className="flex items-center gap-2 text-indigo-900 font-bold mb-1">
                                    <HiMagnifyingGlass className="w-5 h-5 text-indigo-600" />
                                    <span>Cari & Sewa Mobil</span>
                                </div>
                                <p className="text-xs text-gray-600">Lihat tempat peminjaman mobil dan sewa baru.</p>
                            </div>
                            <span className="text-xs font-bold text-indigo-600 mt-4 flex items-center gap-1 group-hover:translate-x-1 transition-transform">
                                Buka Tempat Sewa <HiArrowRight className="w-4 h-4" />
                            </span>
                        </Link>

                        <Link
                            href={route('rentals.index')}
                            className="p-4 rounded-xl border border-amber-100 bg-amber-50/50 hover:bg-amber-100/60 transition group flex flex-col justify-between"
                        >
                            <div>
                                <div className="flex items-center gap-2 text-amber-900 font-bold mb-1">
                                    <HiClipboardDocumentList className="w-5 h-5 text-amber-600" />
                                    <span>Lihat Riwayat Disewa</span>
                                </div>
                                <p className="text-xs text-gray-600">Cek daftar mobil yang sedang Anda sewa aktif.</p>
                            </div>
                            <span className="text-xs font-bold text-amber-600 mt-4 flex items-center gap-1 group-hover:translate-x-1 transition-transform">
                                Cek Sewa Aktif <HiArrowRight className="w-4 h-4" />
                            </span>
                        </Link>

                        <Link
                            href={route('rentals.return-view')}
                            className="p-4 rounded-xl border border-emerald-100 bg-emerald-50/50 hover:bg-emerald-100/60 transition group flex flex-col justify-between"
                        >
                            <div>
                                <div className="flex items-center gap-2 text-emerald-900 font-bold mb-1">
                                    <HiArrowPath className="w-5 h-5 text-emerald-600" />
                                    <span>Pengembalian Mobil</span>
                                </div>
                                <p className="text-xs text-gray-600">Kembalikan mobil dengan nomor plat dan hitung total biaya.</p>
                            </div>
                            <span className="text-xs font-bold text-emerald-600 mt-4 flex items-center gap-1 group-hover:translate-x-1 transition-transform">
                                Proses Pengembalian <HiArrowRight className="w-4 h-4" />
                            </span>
                        </Link>
                    </div>
                </div>

            </div>
        </AuthenticatedLayout>
    );
}