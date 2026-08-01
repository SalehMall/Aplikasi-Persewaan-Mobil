import { useState } from 'react';
import InputError from '@/Components/InputError';
import { Head, Link, useForm } from '@inertiajs/react';
import { FaCarSide } from 'react-icons/fa6';
import {
    HiUser,
    HiEnvelope,
    HiLockClosed,
    HiEye,
    HiEyeSlash,
    HiPhone,
    HiMapPin,
    HiIdentification,
    HiArrowRight
} from 'react-icons/hi2';

export default function Register() {
    const [showPassword, setShowPassword] = useState(false);
    const [showConfirmPassword, setShowConfirmPassword] = useState(false);

    const { data, setData, post, processing, errors, reset } = useForm({
        name: '',
        email: '',
        address: '',
        phone_number: '',
        sim_number: '',
        password: '',
        password_confirmation: '',
    });

    const submit = (e) => {
        e.preventDefault();
        post(route('register'), {
            onFinish: () => reset('password', 'password_confirmation'),
        });
    };

    return (
        <div className="min-h-screen flex bg-slate-900 font-sans">
            <Head title="Daftar Akun - Premium Car Rental" />

            {/* PANEL KIRI */}
            <div className="hidden md:flex md:w-1/2 relative bg-slate-100 text-white flex-col justify-between p-10 lg:p-12 overflow-hidden border-r border-slate-800">
                <div
                    className="absolute inset-0 bg-cover bg-center z-0 opacity-60 transition-transform duration-1000 scale-105"
                    style={{
                        backgroundImage: `url('/img/bg-login1.png')`,
                    }}>
                </div>
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/60 to-slate-950/80 z-0"></div>

                <div className="relative z-10 flex items-center gap-3">
                    <div className="p-2.5 bg-blue-600 rounded-2xl shadow-lg shadow-blue-600/40">
                        <FaCarSide className="w-6 h-6 text-white" />
                    </div>
                    <div>
                        <h1 className="font-black text-base tracking-wide text-white leading-none">Premium Car</h1>
                        <p className="text-[10px] text-blue-400 font-bold tracking-widest uppercase mt-0.5">RENTAL MOBIL</p>
                    </div>
                </div>

                <div className="relative z-10 max-w-md my-auto py-12">
                    <h2 className="text-3xl lg:text-5xl font-black text-white leading-tight tracking-tight">
                        Bergabung Bersama Kami
                    </h2>
                    <p className="text-gray-300 text-sm lg:text-base mt-4 leading-relaxed font-normal">
                        Daftarkan akun Anda sekarang untuk menikmati kemudahan layanan sewa mobil cepat, aman, dan harga terbaik.
                    </p>
                </div>
            </div>

            {/* PANEL KANAN */}
            <div className="w-full md:w-1/2 bg-slate-100 flex flex-col justify-between p-6 sm:p-10 overflow-y-auto">
                <div className="my-auto max-w-lg w-full mx-auto bg-white p-6 sm:p-8 rounded-3xl shadow-2xl border border-gray-100 my-6">
                    <div className="text-center mb-6">
                        <h3 className="text-2xl sm:text-3xl font-extrabold text-gray-900 tracking-tight">Buat Akun Baru</h3>
                        <p className="text-xs text-gray-500 mt-1 font-medium">Lengkapi data pribadi Anda di bawah ini</p>
                    </div>

                    <form onSubmit={submit} className="space-y-4">
                        <div>
                            <label className="block text-xs font-bold text-gray-700 mb-1">Nama Lengkap</label>
                            <div className="relative">
                                <HiUser className="w-5 h-5 absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400" />
                                <input
                                    id="name"
                                    type="text"
                                    name="name"
                                    placeholder="Masukkan nama lengkap Anda"
                                    className="w-full pl-10 pr-4 py-2.5 bg-gray-50/50 border border-gray-200 rounded-xl text-sm focus:bg-white focus:ring-2 focus:ring-blue-600 focus:border-transparent transition"
                                    value={data.name}
                                    onChange={(e) => setData('name', e.target.value)}
                                    required
                                />
                            </div>
                            <InputError message={errors.name} className="mt-1" />
                        </div>

                        <div>
                            <label className="block text-xs font-bold text-gray-700 mb-1">Alamat Email</label>
                            <div className="relative">
                                <HiEnvelope className="w-5 h-5 absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400" />
                                <input
                                    id="email"
                                    type="email"
                                    name="email"
                                    placeholder="nama@email.com"
                                    className="w-full pl-10 pr-4 py-2.5 bg-gray-50/50 border border-gray-200 rounded-xl text-sm focus:bg-white focus:ring-2 focus:ring-blue-600 focus:border-transparent transition"
                                    value={data.email}
                                    onChange={(e) => setData('email', e.target.value)}
                                    required
                                />
                            </div>
                            <InputError message={errors.email} className="mt-1" />
                        </div>

                        <div>
                            <label className="block text-xs font-bold text-gray-700 mb-1">Alamat Domisili</label>
                            <div className="relative">
                                <HiMapPin className="w-5 h-5 absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400" />
                                <input
                                    id="address"
                                    type="text"
                                    name="address"
                                    placeholder="Masukkan alamat domisili Anda"
                                    className="w-full pl-10 pr-4 py-2.5 bg-gray-50/50 border border-gray-200 rounded-xl text-sm focus:bg-white focus:ring-2 focus:ring-blue-600 focus:border-transparent transition"
                                    value={data.address}
                                    onChange={(e) => setData('address', e.target.value)}
                                    required
                                />
                            </div>
                            <InputError message={errors.address} className="mt-1" />
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                            <div>
                                <label className="block text-xs font-bold text-gray-700 mb-1">Nomor Telepon / WA</label>
                                <div className="relative">
                                    <HiPhone className="w-5 h-5 absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400" />
                                    <input
                                        id="phone_number"
                                        type="text"
                                        name="phone_number"
                                        placeholder="08123456789"
                                        className="w-full pl-10 pr-4 py-2.5 bg-gray-50/50 border border-gray-200 rounded-xl text-sm focus:bg-white focus:ring-2 focus:ring-blue-600 focus:border-transparent transition"
                                        value={data.phone_number}
                                        onChange={(e) => setData('phone_number', e.target.value)}
                                        required
                                    />
                                </div>
                                <InputError message={errors.phone_number} className="mt-1" />
                            </div>

                            <div>
                                <label className="block text-xs font-bold text-gray-700 mb-1">Nomor SIM</label>
                                <div className="relative">
                                    <HiIdentification className="w-5 h-5 absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400" />
                                    <input
                                        id="sim_number"
                                        type="text"
                                        name="sim_number"
                                        placeholder="Contoh: 1234567890"
                                        className="w-full pl-10 pr-4 py-2.5 bg-gray-50/50 border border-gray-200 rounded-xl text-sm focus:bg-white focus:ring-2 focus:ring-blue-600 focus:border-transparent transition"
                                        value={data.sim_number}
                                        onChange={(e) => setData('sim_number', e.target.value)}
                                        required
                                    />
                                </div>
                                <InputError message={errors.sim_number} className="mt-1" />
                            </div>
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                            <div>
                                <label className="block text-xs font-bold text-gray-700 mb-1">Password</label>
                                <div className="relative">
                                    <HiLockClosed className="w-5 h-5 absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400" />
                                    <input
                                        id="password"
                                        type={showPassword ? 'text' : 'password'}
                                        name="password"
                                        placeholder="••••••••"
                                        className="w-full pl-10 pr-10 py-2.5 bg-gray-50/50 border border-gray-200 rounded-xl text-sm focus:bg-white focus:ring-2 focus:ring-blue-600 focus:border-transparent transition"
                                        value={data.password}
                                        onChange={(e) => setData('password', e.target.value)}
                                        required
                                    />
                                    <button
                                        type="button"
                                        onClick={() => setShowPassword(!showPassword)}
                                        className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 transition"
                                    >
                                        {showPassword ? <HiEyeSlash className="w-4 h-4" /> : <HiEye className="w-4 h-4" />}
                                    </button>
                                </div>
                                <InputError message={errors.password} className="mt-1" />
                            </div>

                            <div>
                                <label className="block text-xs font-bold text-gray-700 mb-1">Konfirmasi Password</label>
                                <div className="relative">
                                    <HiLockClosed className="w-5 h-5 absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400" />
                                    <input
                                        id="password_confirmation"
                                        type={showConfirmPassword ? 'text' : 'password'}
                                        name="password_confirmation"
                                        placeholder="••••••••"
                                        className="w-full pl-10 pr-10 py-2.5 bg-gray-50/50 border border-gray-200 rounded-xl text-sm focus:bg-white focus:ring-2 focus:ring-blue-600 focus:border-transparent transition"
                                        value={data.password_confirmation}
                                        onChange={(e) => setData('password_confirmation', e.target.value)}
                                        required
                                    />
                                    <button
                                        type="button"
                                        onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                                        className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 transition"
                                    >
                                        {showConfirmPassword ? <HiEyeSlash className="w-4 h-4" /> : <HiEye className="w-4 h-4" />}
                                    </button>
                                </div>
                                <InputError message={errors.password_confirmation} className="mt-1" />
                            </div>
                        </div>

                        <button
                            type="submit"
                            disabled={processing}
                            className="w-full bg-blue-600 hover:bg-blue-700 text-white font-black py-3.5 rounded-xl text-sm transition shadow-lg shadow-blue-600/30 uppercase tracking-wider mt-2 flex items-center justify-center gap-2"
                        >
                            <span>Daftar Sekarang</span>
                            <HiArrowRight className="w-4 h-4" />
                        </button>
                        
                        <p className="text-center text-xs text-gray-500 pt-2">
                            Sudah memiliki akun?{' '}
                            <Link href={route('login')} className="font-bold text-blue-600 hover:underline">
                                Masuk sekarang
                            </Link>
                        </p>
                    </form>
                </div>

                <div className="text-center text-[11px] text-gray-400 py-4">
                    © {new Date().getFullYear()} Rental Mobil. All rights reserved.
                </div>
            </div>

        </div>
    );
}