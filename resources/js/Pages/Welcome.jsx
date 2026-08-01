import { useState, useEffect } from 'react';
import { Head, Link } from '@inertiajs/react';
import { FaCarSide } from 'react-icons/fa6';
import {
    HiShieldCheck,
    HiStar,
    HiClock,
    HiCheckCircle,
    HiArrowRight,
    HiPhone,
    HiMapPin,
    HiEnvelope,
    HiUserGroup,
    HiCog6Tooth,
    HiChevronLeft,
    HiChevronRight
} from 'react-icons/hi2';

export default function Welcome({ auth, cars = [] }) {
    const user = auth?.user;
    const heroSliderImages = [
        {
            src: '/img/cars/fortuner.png',
            title: 'Toyota Fortuner 2.8 GR Sport',
            tag: 'SUV Premium'
        },
        {
            src: '/img/cars/pajero.png',
            title: 'Mitsubishi Pajero Sport Dakar',
            tag: 'SUV High Performance'
        },
        {
            src: '/img/cars/velos.png',
            title: 'Toyota Veloz Hybrid EV',
            tag: 'MPV Modern & Irit'
        }
    ];

    const [currentSlide, setCurrentSlide] = useState(0);

    useEffect(() => {
        const slideInterval = setInterval(() => {
            setCurrentSlide((prevIndex) => (prevIndex + 1) % heroSliderImages.length);
        }, 3000);

        return () => clearInterval(slideInterval);
    }, [heroSliderImages.length]);

    const nextSlide = () => setCurrentSlide((prev) => (prev + 1) % heroSliderImages.length);
    const prevSlide = () => setCurrentSlide((prev) => (prev - 1 + heroSliderImages.length) % heroSliderImages.length);

    const getCarImage = (car) => {
        if (car?.image) return car.image;
        const name = `${car?.brand || ''} ${car?.model || ''}`.toLowerCase();
        
        if (name.includes('veloz') || name.includes('velos') || name.includes('avanza')) return '/img/cars/velos.png';
        if (name.includes('fortuner')) return '/img/cars/fortuner.png';
        if (name.includes('pajero')) return '/img/cars/pajero.png';
        if (name.includes('innova')) return '/img/cars/innova.png';
        if (name.includes('crv') || name.includes('civic')) return '/img/cars/crv.png';
        
        return '/img/cars/fortuner.png'; 
    };

    return (
        <div className="min-h-screen bg-slate-50 text-slate-800 font-sans antialiased">
            <Head title="Premium Car - Rental Mobil Terpercaya" />

            <header className="sticky top-0 z-50 bg-white/90 backdrop-blur-md border-b border-slate-200/80 shadow-xs">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
                    <Link href="/" className="flex items-center gap-3 group">
                        <div className="p-2.5 bg-blue-600 rounded-xl text-white shadow-sm group-hover:bg-blue-700 transition">
                            <FaCarSide className="w-5 h-5" />
                        </div>
                        <div>
                            <h1 className="font-bold text-base text-slate-900 tracking-tight leading-none">PREMIUM CAR</h1>
                            <p className="text-[10px] text-blue-600 font-semibold uppercase tracking-wider mt-0.5">RENTAL MOBIL</p>
                        </div>
                    </Link>

                    <nav className="hidden md:flex items-center gap-8 text-sm font-semibold text-slate-600">
                        <a href="#beranda" className="hover:text-blue-600 transition">Beranda</a>
                        <a href="#keunggulan" className="hover:text-blue-600 transition">Keunggulan</a>
                        <a href="#katalog" className="hover:text-blue-600 transition">Katalog Mobil</a>
                        <a href="#kontak" className="hover:text-blue-600 transition">Kontak</a>
                    </nav>

                    <div className="flex items-center gap-3">
                        {user ? (
                            <Link
                                href={route('dashboard')}
                                className="bg-blue-600 hover:bg-blue-700 text-white text-sm font-semibold py-2.5 px-5 rounded-xl transition shadow-sm flex items-center gap-2"
                            >
                                <span>Dashboard</span>
                                <HiArrowRight className="w-4 h-4" />
                            </Link>
                        ) : (
                            <>
                                <Link
                                    href={route('login')}
                                    className="text-slate-600 hover:text-slate-900 text-sm font-semibold px-4 py-2.5 rounded-xl transition hover:bg-slate-100"
                                >
                                    Masuk
                                </Link>
                                <Link
                                    href={route('register')}
                                    className="bg-blue-600 hover:bg-blue-700 text-white text-sm font-semibold py-2.5 px-5 rounded-xl transition shadow-sm"
                                >
                                    Daftar Akun
                                </Link>
                            </>
                        )}
                    </div>
                </div>
            </header>

            <section id="beranda" className="bg-white border-b border-slate-200/80 py-12 lg:py-20 overflow-hidden">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
                    
                    <div className="space-y-6 text-left">
                        <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-lg bg-blue-50 text-blue-700 text-xs font-semibold border border-blue-100">
                            <HiCheckCircle className="w-4 h-4 text-blue-600" />
                            Layanan Rental Mobil Terpercaya & Resmi
                        </span>

                        <h1 className="text-4xl sm:text-5xl font-black text-slate-900 tracking-tight leading-tight">
                            Sewa Mobil Mudah & Nyaman untuk Semua Perjalanan Anda
                        </h1>

                        <p className="text-slate-600 text-base leading-relaxed">
                            Pesan mobil pilihan Anda dengan proses transparan, kepastian ketersediaan armada tanpa bentrok, dan harga sewa harian yang terjangkau.
                        </p>

                        <div className="pt-2 flex flex-col sm:flex-row items-center gap-4">
                            <a
                                href="#katalog"
                                className="w-full sm:w-auto bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3.5 px-7 rounded-xl transition shadow-md shadow-blue-600/20 flex items-center justify-center gap-2"
                            >
                                <span>Lihat Katalog Mobil</span>
                                <HiArrowRight className="w-4 h-4" />
                            </a>
                            {!user && (
                                <Link
                                    href={route('login')}
                                    className="w-full sm:w-auto bg-slate-100 hover:bg-slate-200 text-slate-700 font-semibold py-3.5 px-7 rounded-xl transition text-center"
                                >
                                    Sewa Mobil Sekarang
                                </Link>
                            )}
                        </div>
                    </div>

                    <div className="relative h-72 sm:h-96 w-full flex items-center justify-center group">
                        <div className="absolute bottom-6 w-3/4 h-8 bg-slate-900/15 rounded-[100%] blur-xl pointer-events-none"></div>

                        {heroSliderImages.map((slide, index) => (
                            <div
                                key={index}
                                className={`absolute inset-0 flex flex-col items-center justify-center transition-all duration-700 ease-in-out ${
                                    index === currentSlide ? 'opacity-100 scale-100 z-10' : 'opacity-0 scale-95 z-0'
                                }`}
                            >
                                <img
                                    src={slide.src}
                                    alt={slide.title}
                                    className="max-h-full max-w-full object-contain filter drop-shadow-2xl"
                                    onError={(e) => {
                                        e.target.onerror = null;
                                        e.target.src = slide.fallback;
                                    }}
                                />
                            </div>
                        ))}

                        <button
                            onClick={prevSlide}
                            className="absolute left-0 top-1/2 -translate-y-1/2 z-20 p-2 rounded-full bg-white/80 hover:bg-white text-slate-800 border border-slate-200 shadow-md transition opacity-0 group-hover:opacity-100"
                        >
                            <HiChevronLeft className="w-5 h-5" />
                        </button>
                        <button
                            onClick={nextSlide}
                            className="absolute right-0 top-1/2 -translate-y-1/2 z-20 p-2 rounded-full bg-white/80 hover:bg-white text-slate-800 border border-slate-200 shadow-md transition opacity-0 group-hover:opacity-100"
                        >
                            <HiChevronRight className="w-5 h-5" />
                        </button>

                        <div className="absolute -bottom-2 inset-x-0 z-20 flex justify-center gap-1.5">
                            {heroSliderImages.map((_, idx) => (
                                <button
                                    key={idx}
                                    onClick={() => setCurrentSlide(idx)}
                                    className={`h-2 rounded-full transition-all duration-300 ${
                                        idx === currentSlide ? 'w-6 bg-blue-600' : 'w-2 bg-slate-300'
                                    }`}
                                ></button>
                            ))}
                        </div>
                    </div>

                </div>
            </section>

            <section id="keunggulan" className="py-16 bg-slate-50">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
                    <div className="text-center space-y-2 max-w-2xl mx-auto">
                        <h2 className="text-2xl sm:text-3xl font-bold text-slate-900">Mengapa Memilih Kami?</h2>
                        <p className="text-slate-600 text-sm">Standar pelayanan terbaik untuk keamanan dan kenyamanan berkendara Anda.</p>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                    <div className="bg-white p-6 rounded-2xl border border-slate-200/80 shadow-xs space-y-3 text-center">
                        <div className="p-3 bg-blue-50 text-blue-600 rounded-xl w-fit mx-auto">
                            <FaCarSide className="w-5 h-5" />
                        </div>
                        <h3 className="font-bold text-slate-900 text-base">Armada Terawat</h3>
                        <p className="text-slate-500 text-xs leading-relaxed">Seluruh mobil rutin di-service berkala untuk memastikan performa mesin selalu prima.</p>
                    </div>

                    <div className="bg-white p-6 rounded-2xl border border-slate-200/80 shadow-xs space-y-3 text-center">
                        <div className="p-3 bg-blue-50 text-blue-600 rounded-xl w-fit mx-auto">
                            <HiShieldCheck className="w-5 h-5" />
                        </div>
                        <h3 className="font-bold text-slate-900 text-base">Bebas Bentrok Tanggal</h3>
                        <p className="text-slate-500 text-xs leading-relaxed">Sistem memverifikasi ketersediaan armada secara otomatis saat jadwal dipesan.</p>
                    </div>

                    <div className="bg-white p-6 rounded-2xl border border-slate-200/80 shadow-xs space-y-3 text-center">
                        <div className="p-3 bg-blue-50 text-blue-600 rounded-xl w-fit mx-auto">
                            <HiStar className="w-5 h-5" />
                        </div>
                        <h3 className="font-bold text-slate-900 text-base">Harga Transparan</h3>
                        <p className="text-slate-500 text-xs leading-relaxed">Perhitungan biaya sewa berdasarkan durasi hari tanpa ada biaya tersembunyi.</p>
                    </div>

                    <div className="bg-white p-6 rounded-2xl border border-slate-200/80 shadow-xs space-y-3 text-center">
                        <div className="p-3 bg-blue-50 text-blue-600 rounded-xl w-fit mx-auto">
                            <HiClock className="w-5 h-5" />
                        </div>
                        <h3 className="font-bold text-slate-900 text-base">Layanan 24 Jam</h3>
                        <p className="text-slate-500 text-xs leading-relaxed">Tim customer service siap membantu proses peminjaman dan pengembalian kapan saja.</p>
                    </div>
                </div>
                </div>
            </section>

            {/* 4. KATALOG MOBIL (MENAMPILKAN MOBIL DARI DATABASE DENGAN FOTO PNG) */}
            <section id="katalog" className="py-20 bg-white border-t border-slate-200/80">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
                    <div className="text-center space-y-2 max-w-2xl mx-auto">
                        <span className="text-blue-600 font-semibold text-xs uppercase tracking-wider">Katalog Pilihan</span>
                        <h2 className="text-3xl font-bold text-slate-900">Daftar Mobil Terpopuler</h2>
                        <p className="text-slate-600 text-sm">Pilih mobil yang sesuai dengan kebutuhan perjalanan pribadi atau bisnis Anda.</p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {!cars || cars.length === 0 ? (
                            <div className="col-span-3 text-center py-12 text-slate-400 bg-slate-50 rounded-2xl border border-dashed border-slate-200">
                                Belum ada data mobil yang tersedia.
                            </div>
                        ) : (
                            cars.map((car) => {
                                const carImageSrc = getCarImage(car);

                                return (
                                    <div
                                        key={car.id}
                                        className="bg-white rounded-3xl border border-slate-200 p-6 shadow-xs hover:shadow-xl transition-all duration-300 flex flex-col justify-between group"
                                    >
                                        <div>
                                            <div className="flex justify-between items-center mb-2">
                                                <span className="bg-emerald-50 text-emerald-700 font-bold text-xs px-3 py-1 rounded-full border border-emerald-100 flex items-center gap-1">
                                                    <HiCheckCircle className="w-3.5 h-3.5" /> Ready Sewa
                                                </span>
                                                <span className="bg-slate-100 text-slate-700 font-mono text-xs font-bold px-3 py-1 rounded-lg">
                                                    {car.plate_number}
                                                </span>
                                            </div>

                                            {/* TAMPILAN GAMBAR MOBIL TRANSPARAN */}
                                            <div className="relative h-44 my-4 flex items-center justify-center">
                                                <div className="absolute bottom-1 w-4/5 h-4 bg-slate-900/15 rounded-[100%] blur-md pointer-events-none"></div>

                                                <img
                                                    src={carImageSrc}
                                                    alt={`${car.brand} ${car.model}`}
                                                    className="max-h-full max-w-full object-contain filter drop-shadow-xl relative z-10 group-hover:scale-105 transition-transform duration-300"
                                                    onError={(e) => {
                                                        e.target.onerror = null;
                                                        e.target.src = '/img/cars/fortuner.png';
                                                    }}
                                                />
                                            </div>

                                            <div className="pt-2">
                                                <h3 className="text-xl font-bold text-slate-900">{car.brand}</h3>
                                                <p className="text-sm font-medium text-slate-500">{car.model}</p>
                                            </div>

                                            <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between">
                                                <span className="text-xs text-slate-500">Tarif Sewa Harian</span>
                                                <div>
                                                    <span className="text-lg font-extrabold text-blue-600">
                                                        Rp {Number(car.rental_rate_per_day).toLocaleString('id-ID')}
                                                    </span>
                                                    <span className="text-xs text-slate-400"> / hari</span>
                                                </div>
                                            </div>
                                        </div>

                                        <div className="pt-5">
                                            <Link
                                                href={user ? route('cars.rent') : route('login')}
                                                className="w-full bg-blue-600 hover:bg-blue-700 text-white text-sm font-semibold py-3 rounded-xl transition text-center shadow-xs flex items-center justify-center gap-2"
                                            >
                                                <span>Sewa Mobil</span>
                                                <HiArrowRight className="w-4 h-4" />
                                            </Link>
                                        </div>
                                    </div>
                                );
                            })
                        )}
                    </div>
                </div>
            </section>

            {/* 5. FOOTER */}
            <footer id="kontak" className="bg-slate-900 text-slate-400 text-xs py-12 border-t border-slate-800">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-3 gap-8">
                    <div className="space-y-3">
                        <div className="flex items-center gap-2.5">
                            <div className="p-2 bg-blue-600 rounded-lg text-white">
                                <FaCarSide className="w-4 h-4" />
                            </div>
                            <span className="font-bold text-white text-base">PREMIUM CAR RENTAL</span>
                        </div>
                        <p className="text-slate-400 leading-relaxed">
                            Layanan sewa mobil terpercaya dengan proses peminjaman instan, verifikasi bebas bentrok, dan kalkulasi sewa otomatis.
                        </p>
                    </div>

                    <div className="space-y-2">
                        <h4 className="font-bold text-white text-sm mb-3">Informasi Kontak</h4>
                        <p className="flex items-center gap-2"><HiMapPin className="w-4 h-4 text-blue-400" /> Jl. Sudirman No. 123, Jakarta Pusat</p>
                        <p className="flex items-center gap-2"><HiPhone className="w-4 h-4 text-blue-400" /> +62 812-3456-7890</p>
                        <p className="flex items-center gap-2"><HiEnvelope className="w-4 h-4 text-blue-400" /> info@premiumcar.com</p>
                    </div>

                    <div className="space-y-2">
                        <h4 className="font-bold text-white text-sm mb-3">Navigasi</h4>
                        <p><a href="#beranda" className="hover:text-white transition">Beranda</a></p>
                        <p><a href="#katalog" className="hover:text-white transition">Katalog Armada Mobil</a></p>
                        <p><Link href={route('login')} className="hover:text-white transition">Masuk Akun</Link></p>
                    </div>
                </div>

                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 border-t border-slate-800 mt-8 pt-6 text-center text-slate-500">
                    © {new Date().getFullYear()} Premium Car Rental. All rights reserved.
                </div>
            </footer>
        </div>
    );
}