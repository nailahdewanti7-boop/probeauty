import { Form, Head } from '@inertiajs/react';
import { ArrowRight, CircleCheck, Eye, EyeOff, Lock, Sparkles, User } from 'lucide-react';
import { useState } from 'react';
import InputError from '@/components/input-error';
import { Checkbox } from '@/components/ui/checkbox';
import { Spinner } from '@/components/ui/spinner';
import { store } from '@/routes/login';


type Props = {
    status?: string;
    canResetPassword: boolean;
};

const mawar = '#C96476';
const mawarTua = '#B64D61';

// Butiran cahaya yang naik perlahan (posisi tetap supaya tampilan stabil)
const titik = [
    { kiri: 8, ukuran: 6, tunda: 0, durasi: 16 },
    { kiri: 18, ukuran: 10, tunda: 4, durasi: 20 },
    { kiri: 27, ukuran: 5, tunda: 9, durasi: 15 },
    { kiri: 36, ukuran: 8, tunda: 2, durasi: 22 },
    { kiri: 46, ukuran: 12, tunda: 7, durasi: 24 },
    { kiri: 55, ukuran: 6, tunda: 12, durasi: 17 },
    { kiri: 64, ukuran: 9, tunda: 5, durasi: 21 },
    { kiri: 73, ukuran: 5, tunda: 10, durasi: 18 },
    { kiri: 82, ukuran: 11, tunda: 1, durasi: 23 },
    { kiri: 91, ukuran: 7, tunda: 8, durasi: 19 },
];

function LatarLembut() {
    const tepiMemudar =
        'linear-gradient(to bottom, transparent 0%, black 15%, black 85%, transparent 100%)';

    return (
        <div className="pointer-events-none absolute inset-0 overflow-hidden bg-[#F3E4DC]">
            {/* Lapisan belakang: video yang sama, diperbesar dan diburamkan */}
            <video
                src="/video/login-bg.mp4"
                poster="/video/login-bg-poster.jpg"
                autoPlay
                muted
                loop
                playsInline
                preload="auto"
                aria-hidden="true"
                className="absolute inset-0 size-full scale-110 object-cover blur-2xl"
            />

            {/* Lapisan depan: video utuh, tidak dipotong */}
            <div
                className="absolute top-1/2 left-0 aspect-video w-full -translate-y-1/2"
                style={{ WebkitMaskImage: tepiMemudar, maskImage: tepiMemudar }}
            >
                <video
                    src="/video/login-bg.mp4"
                    poster="/video/login-bg-poster.jpg"
                    autoPlay
                    muted
                    loop
                    playsInline
                    preload="auto"
                    disablePictureInPicture
                    className="size-full object-cover"
                />
            </div>

            {/* Lapisan lembut agar kartu login tetap nyaman dibaca */}
            <div className="absolute inset-0 bg-white/10" />
        </div>
    );
}
function PanelVideo() {
    const [videoGagal, setVideoGagal] = useState(false);

    return (
        <div
            className="relative hidden overflow-hidden md:block md:w-1/2"
            style={{ background: 'linear-gradient(160deg, #F3E3DC, #C9A79F)' }}
        >
            {/* Foto cadangan, tampil kalau video tidak bisa diputar */}
            <img
                src="/images/login-produk.jpg"
                alt=""
                className="absolute inset-0 size-full object-cover"
                onError={(e) => {
                    e.currentTarget.style.display = 'none';
                }}
            />

            {!videoGagal && (
                <video
                    src="/video/login.mp4"
                    autoPlay
                    muted
                    loop
                    playsInline
                    preload="auto"
                    disablePictureInPicture
                    onError={() => setVideoGagal(true)}
                    className="absolute inset-0 size-full object-cover"
                />
            )}

            <div className="absolute inset-0 bg-gradient-to-t from-black/35 via-transparent to-black/5" />

            <div className="absolute top-6 right-6 flex items-center gap-2 rounded-full bg-white/90 px-4 py-2 text-xs font-medium shadow-sm backdrop-blur">
                <CircleCheck className="size-4 text-emerald-600" />
                100% Terintegrasi Audit Log
            </div>

            <p className="absolute right-6 bottom-6 text-[11px] tracking-widest text-white/90 uppercase">
                Lumière Rosée Edition &bull; Toko Skincare
            </p>
        </div>
    );
}

export default function Login({ status }: Props) {
    const [lihat, setLihat] = useState(false);
    const [lupa, setLupa] = useState(false);

    return (
        <>
            <Head title="Masuk">
                <link rel="preconnect" href="https://fonts.googleapis.com" />
                <link
                    href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@500;600&display=swap"
                    rel="stylesheet"
                />
            </Head>

            <div className="fixed inset-0 z-50 flex bg-white text-[#262626]">
                {/* Sisi kiri: latar bergerak + kartu formulir */}
                <div className="relative w-full overflow-hidden md:w-1/2">
                    <LatarLembut />

                    <div className="relative z-10 flex h-full flex-col overflow-y-auto px-6 py-10 sm:px-12">
                        <div className="mx-auto my-auto w-full max-w-md rounded-3xl border border-white/70 bg-white/65 p-8 shadow-xl shadow-[#C96476]/10 backdrop-blur-xl sm:p-10">
                            <div className="flex items-center gap-3">
                                <div
                                    className="flex size-11 items-center justify-center rounded-xl text-white shadow-md"
                                    style={{ background: `linear-gradient(135deg, #D894A3, ${mawar})` }}
                                >
                                    <Sparkles className="size-5" />
                                </div>
                                <div>
                                    <div className="flex items-center gap-2">
                                        <span
                                            className="text-xl tracking-wide"
                                            style={{ fontFamily: "'Cormorant Garamond', serif", fontWeight: 600 }}
                                        >
                                            PRO BEAUTY
                                        </span>
                                        <span
                                            className="rounded px-1.5 py-0.5 text-[10px] font-medium"
                                            style={{ background: '#FBEAEE', color: '#993C4E' }}
                                        >
                                            ERP SUITE
                                        </span>
                                    </div>
                                    <p className="text-xs text-neutral-500">
                                        Inventory &amp; Stock Management
                                    </p>
                                </div>
                            </div>

                            <h1
                                className="mt-8 text-3xl"
                                style={{ fontFamily: "'Cormorant Garamond', serif", fontWeight: 600 }}
                            >
                                Selamat Datang di Pro Beauty
                            </h1>
                            <p className="mt-2 text-sm leading-relaxed text-neutral-600">
                                Sistem Informasi Manajemen Produk dan Persediaan Toko
                                Skincare Berbasis Web.
                            </p>

                            <Form
                                {...store.form()}
                                resetOnSuccess={['password']}
                                className="mt-8 flex flex-col gap-5"
                            >
                                {({ processing, errors }) => (
                                    <>
                                        <div className="grid gap-2">
                                            <label
                                                htmlFor="username"
                                                className="text-xs font-medium tracking-wide text-neutral-700"
                                            >
                                                USERNAME / ID PEGAWAI
                                            </label>
                                            <div className="relative">
                                                <User className="absolute top-1/2 left-4 size-4 -translate-y-1/2 text-neutral-400" />
                                                <input
                                                    id="username"
                                                    name="username"
                                                    type="text"
                                                    required
                                                    autoFocus
                                                    tabIndex={1}
                                                    autoComplete="username"
                                                    placeholder="Masukkan username terdaftar"
                                                    className="h-12 w-full rounded-xl border border-[#E7E2E3] bg-white/80 pr-4 pl-11 text-sm outline-none placeholder:text-neutral-400 focus:border-[#C96476] focus:ring-2 focus:ring-[#C96476]/20"
                                                />
                                            </div>
                                            <InputError message={errors.username} />
                                        </div>

                                        <div className="grid gap-2">
                                            <label
                                                htmlFor="password"
                                                className="text-xs font-medium tracking-wide text-neutral-700"
                                            >
                                                KATA SANDI
                                            </label>
                                            <div className="relative">
                                                <Lock className="absolute top-1/2 left-4 size-4 -translate-y-1/2 text-neutral-400" />
                                                <input
                                                    id="password"
                                                    name="password"
                                                    type={lihat ? 'text' : 'password'}
                                                    required
                                                    tabIndex={2}
                                                    autoComplete="current-password"
                                                    placeholder="Masukkan kata sandi"
                                                    className="h-12 w-full rounded-xl border border-[#E7E2E3] bg-white/80 pr-12 pl-11 text-sm outline-none placeholder:text-neutral-400 focus:border-[#C96476] focus:ring-2 focus:ring-[#C96476]/20"
                                                />
                                                <button
                                                    type="button"
                                                    onClick={() => setLihat((v) => !v)}
                                                    className="absolute top-1/2 right-4 -translate-y-1/2 text-neutral-400 hover:text-neutral-600"
                                                    aria-label="Tampilkan atau sembunyikan kata sandi"
                                                >
                                                    {lihat ? (
                                                        <EyeOff className="size-4" />
                                                    ) : (
                                                        <Eye className="size-4" />
                                                    )}
                                                </button>
                                            </div>
                                            <InputError message={errors.password} />
                                        </div>

                                        <div className="flex items-center justify-between text-xs">
                                            <label className="flex items-center gap-2 text-neutral-600">
                                                <Checkbox id="remember" name="remember" tabIndex={3} />
                                                Ingat Saya di Perangkat Ini
                                            </label>
                                            <button
                                                type="button"
                                                onClick={() => setLupa((v) => !v)}
                                                style={{ color: mawarTua }}
                                                className="hover:underline"
                                            >
                                                Lupa Password?
                                            </button>
                                        </div>

                                        {lupa && (
                                            <p className="rounded-lg bg-[#FBEAEE] px-3 py-2 text-xs text-[#993C4E]">
                                                Hubungi pemilik toko untuk mengatur ulang kata sandi Anda.
                                            </p>
                                        )}

                                        <button
                                            type="submit"
                                            tabIndex={4}
                                            disabled={processing}
                                            data-test="login-button"
                                            style={{ background: mawar }}
                                            className="flex h-12 w-full items-center justify-center gap-2 rounded-xl text-sm font-medium text-white shadow-lg shadow-[#C96476]/30 transition hover:opacity-90 disabled:opacity-60"
                                        >
                                            {processing && <Spinner />}
                                            Masuk ke Sistem Persediaan
                                            <ArrowRight className="size-4" />
                                        </button>
                                    </>
                                )}
                            </Form>

                            {status && (
                                <div className="mt-4 text-center text-sm font-medium text-green-600">
                                    {status}
                                </div>
                            )}

                            <p className="mt-8 border-t border-neutral-200/70 pt-4 text-xs text-neutral-400">
                                Pro Beauty v2.4.0 &bull; Hak Cipta 2024 Terlindungi
                            </p>
                        </div>
                    </div>
                </div>

                {/* Sisi kanan: video produk */}
                <PanelVideo />
            </div>
        </>
    );
}

Login.layout = {
    title: 'Masuk',
    description: 'Masukkan username dan kata sandi Anda',
};