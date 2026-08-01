import { useState } from 'react';
import Checkbox from '@/Components/Checkbox';
import InputError from '@/Components/InputError';
import { Head, Link, useForm } from '@inertiajs/react';
import { FcGoogle } from 'react-icons/fc';
import { FaCarSide, FaFacebook } from 'react-icons/fa6';
import {
    HiEnvelope,
    HiLockClosed,
    HiEye,
    HiEyeSlash,
    HiShieldCheck,
    HiStar,
    HiClock
} from 'react-icons/hi2';

export default function Login({ status, canResetPassword }) {
    const [showPassword, setShowPassword] = useState(false);

    const { data, setData, post, processing, errors, reset } = useForm({
        email: '',
        password: '',
        remember: false,
    });

    const submit = (e) => {
        e.preventDefault();
        post(route('login'), {
            onFinish: () => reset('password'),
        });
    };

    return (
        <div className="min-h-screen flex bg-slate-900 font-sans">
            <Head title="Masuk Akun - Jasamedika Rental" />
            {/* PANEL KIRI */}
            <div className="hidden md:flex md:w-1/2 relative bg-slate-100 text-white flex-col justify-between p-10 lg:p-12 overflow-hidden border-r border-slate-800">
                <div
                    className="absolute inset-0 bg-cover bg-center z-0 opacity-60 transition-transform duration-1000 scale-105"
                    style={{
                        backgroundImage: `url('/img/bg-login1.png')`,
                    }}
                ></div>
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
                        Premium Car Rental
                    </h2>
                    <p className="text-gray-300 text-sm lg:text-base mt-4 leading-relaxed font-normal">
                        Nikmati pengalaman menyewa mobil dengan cepat, aman, dan harga terbaik.
                    </p>
                </div>

                
            </div>

            {/* PANEL KANAN */}
            <div className="w-full md:w-1/2 bg-slate-100 flex flex-col justify-between p-6 sm:p-12 overflow-y-auto">
                
                <div className="my-auto max-w-md w-full mx-auto bg-white p-8 sm:p-10 rounded-3xl shadow-2xl border border-gray-100">
                    <div className="text-center mb-8">
                        <h3 className="text-2xl sm:text-3xl font-extrabold text-gray-900 tracking-tight">Welcome Back!</h3>
                        <p className="text-xs text-gray-500 mt-2 font-medium">Login ke akun Anda untuk melanjutkan</p>
                    </div>

                    {status && (
                        <div className="mb-4 text-xs font-medium text-emerald-600 bg-emerald-50 p-3 rounded-xl border border-emerald-200">
                            {status}
                        </div>
                    )}

                    <form onSubmit={submit} className="space-y-5">
                        <div>
                            <label className="block text-xs font-bold text-gray-700 mb-1.5">Email</label>
                            <div className="relative">
                                <HiEnvelope className="w-5 h-5 absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400" />
                                <input
                                    id="email"
                                    type="email"
                                    name="email"
                                    placeholder="Masukkan email Anda"
                                    className="w-full pl-10 pr-4 py-3 bg-gray-50/50 border border-gray-200 rounded-xl text-sm focus:bg-white focus:ring-2 focus:ring-blue-600 focus:border-transparent transition"
                                    value={data.email}
                                    onChange={(e) => setData('email', e.target.value)}
                                    required
                                />
                            </div>
                            <InputError message={errors.email} className="mt-1" />
                        </div>

                        <div>
                            <label className="block text-xs font-bold text-gray-700 mb-1.5">Password</label>
                            <div className="relative">
                                <HiLockClosed className="w-5 h-5 absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400" />
                                <input
                                    id="password"
                                    type={showPassword ? 'text' : 'password'}
                                    name="password"
                                    placeholder="Masukkan password"
                                    className="w-full pl-10 pr-11 py-3 bg-gray-50/50 border border-gray-200 rounded-xl text-sm focus:bg-white focus:ring-2 focus:ring-blue-600 focus:border-transparent transition"
                                    value={data.password}
                                    onChange={(e) => setData('password', e.target.value)}
                                    required
                                />
                                <button
                                    type="button"
                                    onClick={() => setShowPassword(!showPassword)}
                                    className="absolute right-3.5 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 transition"
                                >
                                    {showPassword ? <HiEyeSlash className="w-5 h-5" /> : <HiEye className="w-5 h-5" />}
                                </button>
                            </div>
                            <InputError message={errors.password} className="mt-1" />
                        </div>

                        <div className="flex items-center justify-between text-xs pt-1">
                            <label className="flex items-center gap-2 cursor-pointer font-semibold text-gray-600">
                                <Checkbox
                                    name="remember"
                                    checked={data.remember}
                                    onChange={(e) => setData('remember', e.target.checked)}
                                />
                                Remember Me
                            </label>

                            {canResetPassword && (
                                <Link
                                    href={route('password.request')}
                                    className="font-bold text-blue-600 hover:text-blue-700"
                                >
                                    Lupa Password?
                                </Link>
                            )}
                        </div>

                        <button
                            type="submit"
                            disabled={processing}
                            className="w-full bg-blue-600 hover:bg-blue-700 text-white font-black py-3.5 rounded-xl text-sm transition shadow-lg shadow-blue-600/30 uppercase tracking-wider mt-2"
                        >
                            LOGIN SEKARANG
                        </button>

                        <p className="text-center text-xs text-gray-500 pt-3">
                            Belum punya akun?{' '}
                            <Link href={route('register')} className="font-bold text-blue-600 hover:underline">
                                Daftar sekarang
                            </Link>
                        </p>
                    </form>
                </div>

                <div className="text-center text-[11px] text-gray-400 pt-6">
                    © {new Date().getFullYear()} Rental Mobil. All rights reserved.
                </div>
            </div>

        </div>
    );
}