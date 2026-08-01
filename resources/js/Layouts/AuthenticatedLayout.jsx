import { useState } from 'react';
import ApplicationLogo from '@/Components/ApplicationLogo';
import Dropdown from '@/Components/Dropdown';
import { Link, usePage } from '@inertiajs/react';
import { FaCarSide } from 'react-icons/fa6';
import {
    HiSquares2X2,
    HiDocumentText,
    HiClipboardDocumentList,
    HiArrowPath,
    HiArrowRightOnRectangle,
    HiBars3,
    HiXMark,
    HiUserCircle
} from 'react-icons/hi2';

export default function Authenticated({ user: propUser, header, children }) {
    const [isSidebarOpen, setIsSidebarOpen] = useState(false);
    const { auth } = usePage().props;
    const user = propUser || auth?.user || {};

    return (
        <div className="min-h-screen bg-gray-100 flex">
            {isSidebarOpen && (
                <div
                    onClick={() => setIsSidebarOpen(false)}
                    className="fixed inset-0 bg-black/50 z-40 md:hidden backdrop-blur-sm"
                ></div>
            )}

            {/* SIDEBAR*/}
            <aside
                className={`fixed md:sticky top-0 left-0 z-50 h-screen w-64 bg-slate-900 text-white flex flex-col justify-between transition-transform duration-300 ease-in-out ${
                    isSidebarOpen ? 'translate-x-0' : '-translate-x-full md:translate-x-0'
                }`}
            >
                <div>
                    <div className="h-16 flex items-center justify-between px-6 border-b border-slate-800">
                        <div className="flex items-center gap-3">
                            <Link href="/">
                                <ApplicationLogo className="block h-8 w-auto fill-current text-blue-400" />
                            </Link>
                            <div>
                                <h1 className="font-bold text-sm tracking-wide text-white">Premium Car</h1>
                                <p className="text-[10px] text-slate-400 font-medium">RENTAL MOBIL</p>
                            </div>
                        </div>

                        <button
                            onClick={() => setIsSidebarOpen(false)}
                            className="md:hidden text-slate-400 hover:text-white"
                        >
                            <HiXMark className="w-6 h-6" />
                        </button>
                    </div>
                    <nav className="p-4 space-y-1.5">
                        <p className="px-3 text-[10px] font-bold text-slate-500 uppercase tracking-wider mb-2">
                            Menu Utama
                        </p>
                        <Link
                            href={route('cars.rent')}
                            className={`flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm font-medium transition ${
                                route().current('cars.rent')
                                    ? 'bg-blue-600 text-white font-semibold shadow-md shadow-blue-600/30'
                                    : 'text-slate-400 hover:bg-slate-800 hover:text-white'
                            }`}
                        >
                            <FaCarSide className="w-5 h-5" />
                            Sewa Mobil
                        </Link>
                        <Link
                            href={route('cars.data')}
                            className={`flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm font-medium transition ${
                                route().current('cars.data')
                                    ? 'bg-blue-600 text-white font-semibold shadow-md shadow-blue-600/30'
                                    : 'text-slate-400 hover:bg-slate-800 hover:text-white'
                            }`}
                        >
                            <HiDocumentText className="w-5 h-5" />
                            Data Mobil
                        </Link>
                        <Link
                            href={route('rentals.index')}
                            className={`flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm font-medium transition ${
                                route().current('rentals.index')
                                    ? 'bg-blue-600 text-white font-semibold shadow-md shadow-blue-600/30'
                                    : 'text-slate-400 hover:bg-slate-800 hover:text-white'
                            }`}
                        >
                            <HiClipboardDocumentList className="w-5 h-5" />
                            Riwayat Mobil Disewa
                        </Link>
                        <Link
                            href={route('rentals.return-view')}
                            className={`flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm font-medium transition ${
                                route().current('rentals.return-view')
                                    ? 'bg-blue-600 text-white font-semibold shadow-md shadow-blue-600/30'
                                    : 'text-slate-400 hover:bg-slate-800 hover:text-white'
                            }`}
                        >
                            <HiArrowPath className="w-5 h-5" />
                            Pengembalian Mobil
                        </Link>
                    </nav>
                </div>
                <div className="p-4 border-t border-slate-800 bg-slate-950/40">
                    <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2.5 truncate pr-2">
                            <HiUserCircle className="w-8 h-8 text-slate-400 shrink-0" />
                            <div className="truncate">
                                <p className="text-xs font-bold text-white truncate">{user?.name || 'Pengguna'}</p>
                                <p className="text-[10px] text-slate-400 truncate">{user?.email || ''}</p>
                            </div>
                        </div>

                        <Link
                            href={route('logout')}
                            method="post"
                            as="button"
                            className="p-2 rounded-lg bg-slate-800 text-slate-400 hover:text-red-400 hover:bg-slate-700 transition"
                            title="Log Out"
                        >
                            <HiArrowRightOnRectangle className="w-4 h-4" />
                        </Link>
                    </div>
                </div>
            </aside>

            {/* KONTEN UTAMA */}
            <div className="flex-1 flex flex-col min-w-0">
                <header className="bg-white shadow-sm h-16 flex items-center justify-between px-4 sm:px-6 z-10">
                    <div className="flex items-center gap-4">
                        <button
                            onClick={() => setIsSidebarOpen(!isSidebarOpen)}
                            className="md:hidden p-2 rounded-lg text-gray-600 hover:text-gray-900 hover:bg-gray-100"
                        >
                            <HiBars3 className="w-6 h-6" />
                        </button>
                        {header && <div>{header}</div>}
                    </div>

                    <div className="flex items-center gap-3">
                        <Dropdown>
                            <Dropdown.Trigger>
                                <span className="inline-flex rounded-md">
                                    <button
                                        type="button"
                                        className="inline-flex items-center px-3 py-2 border border-transparent text-sm leading-4 font-medium rounded-md text-gray-500 bg-white hover:text-gray-700 focus:outline-none transition ease-in-out duration-150"
                                    >
                                        <span className="font-semibold text-gray-800">{user?.name || 'Pengguna'}</span>
                                        <svg
                                            className="ms-2 -me-0.5 h-4 w-4"
                                            xmlns="http://www.w3.org/2000/svg"
                                            viewBox="0 0 20 20"
                                            fill="currentColor"
                                        >
                                            <path
                                                fillRule="evenodd"
                                                d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z"
                                                clipRule="evenodd"
                                            />
                                        </svg>
                                    </button>
                                </span>
                            </Dropdown.Trigger>

                            <Dropdown.Content>
                                <Dropdown.Link href={route('profile.edit')}>Profile Settings</Dropdown.Link>
                                <Dropdown.Link href={route('logout')} method="post" as="button">
                                    Log Out
                                </Dropdown.Link>
                            </Dropdown.Content>
                        </Dropdown>
                    </div>
                </header>

                <main className="flex-1 p-4 sm:p-6 lg:p-8 overflow-y-auto">
                    {children}
                </main>
            </div>
        </div>
    );
}