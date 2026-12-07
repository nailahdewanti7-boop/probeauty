import { Head, Link, usePage } from '@inertiajs/react';
import {
    ArrowRight,
    Boxes,
    FileText,
    History,
    Package,
    PackageMinus,
    PackagePlus,
    TriangleAlert,
} from 'lucide-react';
import { useState } from 'react';
import { dashboard } from '@/routes';

type Ringkasan = {
    total_produk: number;
    total_stok: number;
    jumlah_menipis: number;
    penerimaan_hari_ini: number;
    pengeluaran_hari_ini: number;
};

type ProdukMenipis = {
    id_produk: number;
    kode_produk: string;
    nama_produk: string;
    satuan: string;
    stok_saat_ini: number;
    stok_minimum: number;
    kategori: { nama_kategori: string } | null;
};

type Props = {
    ringkasan: Ringkasan;
    menipis: ProdukMenipis[];
};

function Hero({
    nama,
    peran,
    jumlahMenipis,
}: {
    nama: string;
    peran?: string;
    jumlahMenipis: number;
}) {
    const [fotoGagal, setFotoGagal] = useState(false);

    const tanggal = new Date().toLocaleDateString('id-ID', {
        weekday: 'long',
        day: 'numeric',
        month: 'long',
        year: 'numeric',
    });

    const aksi =
        peran === 'admin'
            ? [
                  { label: 'Catat penerimaan', href: '/admin/penerimaan', ikon: PackagePlus },
                  { label: 'Catat pengeluaran', href: '/admin/pengeluaran', ikon: PackageMinus },
              ]
            : [
                  { label: 'Lihat laporan', href: '/laporan-persediaan', ikon: FileText },
                  { label: 'Riwayat stok', href: '/riwayat-stok', ikon: History },
              ];

    return (
        <div className="grid overflow-hidden rounded-3xl border bg-gradient-to-br from-[#FBEAEE] via-white to-[#F6D9DF] md:grid-cols-[1.35fr_1fr] dark:from-neutral-900 dark:via-neutral-900 dark:to-neutral-800">
            <div className="flex flex-col justify-center gap-4 p-7 md:p-10">
                <p className="text-xs tracking-widest text-primary uppercase">
                    Pro Beauty &bull; Inventory &amp; Stock Management
                </p>

                <h1 className="text-3xl leading-tight md:text-4xl">
                    Selamat datang, {nama}
                </h1>

                <p className="max-w-md text-sm leading-relaxed text-muted-foreground">
                    {jumlahMenipis > 0
                        ? `Ada ${jumlahMenipis} produk dengan stok menipis yang perlu segera diisi ulang.`
                        : 'Semua stok produk dalam kondisi aman hari ini.'}
                </p>

                <p className="text-xs text-muted-foreground">{tanggal}</p>

                <div className="mt-1 flex flex-wrap gap-3">
                    {aksi.map((a, i) => (
                        <Link
                            key={a.href}
                            href={a.href}
                            className={
                                i === 0
                                    ? 'inline-flex items-center gap-2 rounded-xl bg-primary px-4 py-2.5 text-sm font-medium text-primary-foreground shadow-md shadow-primary/30 transition hover:opacity-90'
                                    : 'inline-flex items-center gap-2 rounded-xl border bg-white/70 px-4 py-2.5 text-sm font-medium transition hover:bg-white dark:bg-transparent'
                            }
                        >
                            <a.ikon className="size-4" />
                            {a.label}
                            {i === 0 && <ArrowRight className="size-4" />}
                        </Link>
                    ))}
                </div>
            </div>

            <div
                className="relative hidden min-h-64 md:block"
                style={{ background: 'linear-gradient(160deg, #F3E3DC, #D894A3)' }}
            >
                {!fotoGagal && (
                    <img
                        src="/images/produk-toner.jpg"
                        alt="Pro Beauty Hydrating Rose Petal Toner"
                        onError={() => setFotoGagal(true)}
                        className="absolute inset-0 size-full object-cover"
                    />
                )}
                <div className="absolute inset-y-0 left-0 w-24 bg-gradient-to-r from-[#FBEAEE]/90 to-transparent dark:from-neutral-900/90" />
            </div>
        </div>
    );
}

export default function Dashboard({ ringkasan, menipis }: Props) {
    const { auth } = usePage<{
        auth: { user: { name: string; role?: string } };
    }>().props;

    const kartu = [
        { judul: 'Produk aktif', nilai: ringkasan.total_produk, ikon: Package },
        { judul: 'Total stok', nilai: ringkasan.total_stok, ikon: Boxes },
        {
            judul: 'Stok menipis',
            nilai: ringkasan.jumlah_menipis,
            ikon: TriangleAlert,
            peringatan: ringkasan.jumlah_menipis > 0,
        },
        { judul: 'Penerimaan hari ini', nilai: ringkasan.penerimaan_hari_ini, ikon: PackagePlus },
        { judul: 'Pengeluaran hari ini', nilai: ringkasan.pengeluaran_hari_ini, ikon: PackageMinus },
    ];

    return (
        <>
            <Head title="Dashboard" />

            <div className="flex flex-col gap-6 p-4">
                <Hero
                    nama={auth.user?.name ?? 'Pengguna'}
                    peran={auth.user?.role}
                    jumlahMenipis={ringkasan.jumlah_menipis}
                />

                <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
                    {kartu.map((k) => (
                        <div
                            key={k.judul}
                            className="rounded-2xl border bg-card p-5 shadow-sm"
                        >
                            <div
                                className={
                                    k.peringatan
                                        ? 'flex size-10 items-center justify-center rounded-xl bg-red-50 text-red-600'
                                        : 'flex size-10 items-center justify-center rounded-xl bg-accent text-primary'
                                }
                            >
                                <k.ikon className="size-5" />
                            </div>
                            <p className="mt-4 text-sm text-muted-foreground">{k.judul}</p>
                            <p
                                className={
                                    k.peringatan
                                        ? 'mt-1 text-3xl font-bold text-red-600'
                                        : 'mt-1 text-3xl font-bold'
                                }
                            >
                                {k.nilai}
                            </p>
                        </div>
                    ))}
                </div>

                <div className="overflow-hidden rounded-2xl border bg-card shadow-sm">
                    <div className="flex items-start gap-3 border-b p-5">
                        <div className="flex size-10 items-center justify-center rounded-xl bg-red-50 text-red-600">
                            <TriangleAlert className="size-5" />
                        </div>
                        <div>
                            <h2 className="text-xl font-semibold">Peringatan stok menipis</h2>
                            <p className="text-sm text-muted-foreground">
                                Produk aktif dengan stok sama dengan atau di bawah stok minimum.
                            </p>
                        </div>
                    </div>

                    <div className="overflow-x-auto">
                        <table className="w-full text-left text-sm">
                            <thead className="border-b">
                                <tr>
                                    <th className="p-3 pl-5">Kode</th>
                                    <th className="p-3">Nama produk</th>
                                    <th className="p-3">Kategori</th>
                                    <th className="p-3">Stok saat ini</th>
                                    <th className="p-3">Stok minimum</th>
                                    <th className="p-3 pr-5">Kondisi</th>
                                </tr>
                            </thead>
                            <tbody>
                                {menipis.length === 0 && (
                                    <tr>
                                        <td colSpan={6} className="p-5 text-muted-foreground">
                                            Semua stok aman.
                                        </td>
                                    </tr>
                                )}
                                {menipis.map((p) => {
                                    const persen =
                                        p.stok_minimum > 0
                                            ? Math.min(
                                                  100,
                                                  Math.round((p.stok_saat_ini / p.stok_minimum) * 100),
                                              )
                                            : 0;

                                    return (
                                        <tr key={p.id_produk} className="border-b last:border-0">
                                            <td className="p-3 pl-5">{p.kode_produk}</td>
                                            <td className="p-3 font-medium">{p.nama_produk}</td>
                                            <td className="p-3">{p.kategori?.nama_kategori ?? '-'}</td>
                                            <td className="p-3 font-semibold text-red-600">
                                                {p.stok_saat_ini} {p.satuan}
                                            </td>
                                            <td className="p-3">
                                                {p.stok_minimum} {p.satuan}
                                            </td>
                                            <td className="p-3 pr-5">
                                                <div className="h-2 w-28 overflow-hidden rounded-full bg-red-100">
                                                    <div
                                                        className="h-full rounded-full bg-red-500"
                                                        style={{ width: `${Math.max(persen, 6)}%` }}
                                                    />
                                                </div>
                                            </td>
                                        </tr>
                                    );
                                })}
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>
        </>
    );
}

Dashboard.layout = {
    breadcrumbs: [
        {
            title: 'Dashboard',
            href: dashboard(),
        },
    ],
};