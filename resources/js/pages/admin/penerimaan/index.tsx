import { Head, router, usePage } from '@inertiajs/react';
import {
    Boxes,
    ClipboardList,
    PackagePlus,
    Plus,
    Save,
    Trash2,
} from 'lucide-react';
import { useState } from 'react';
import type { FormEvent } from 'react';
import InputError from '@/components/input-error';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { FotoProduk } from '@/components/foto-produk';

type ProdukPilihan = {
    id_produk: number;
    kode_produk: string;
    nama_produk: string;
    satuan: string;
};

type Penerimaan = {
    id_penerimaan: number;
    nomor_penerimaan: string;
    tanggal_penerimaan: string;
    keterangan: string | null;
    user: { name: string } | null;
    detail: {
        id_detail_penerimaan: number;
        jumlah_masuk: number;
        produk: { nama_produk: string; satuan: string } | null;
    }[];
};

type Props = {
    penerimaan: Penerimaan[];
    produk: ProdukPilihan[];
};

type BarisItem = {
    id_produk: string;
    jumlah_masuk: string;
    catatan: string;
};

const barisKosong = (): BarisItem => ({
    id_produk: '',
    jumlah_masuk: '',
    catatan: '',
});

function sekarangLokal() {
    const d = new Date();
    d.setMinutes(d.getMinutes() - d.getTimezoneOffset());
    return d.toISOString().slice(0, 16);
}

// ---------- Gaya tampilan ----------
const mawar = '#C96476';
const serif = {
    fontFamily: "'Cormorant Garamond', serif",
    fontWeight: 600,
} as const;

const gayaInput =
    'h-11 rounded-xl border-[#EBD3D8] bg-white/90 shadow-none focus-visible:border-[#C96476] focus-visible:ring-[3px] focus-visible:ring-[#C96476]/20';

const gayaSelect =
    'h-11 w-full rounded-xl border border-[#EBD3D8] bg-white/90 px-3 text-sm outline-none transition focus:border-[#C96476] focus:ring-[3px] focus:ring-[#C96476]/20';

const kartuKaca =
    'rounded-2xl border border-white/70 bg-white/75 shadow-lg shadow-[#C96476]/10 backdrop-blur-xl';

export default function PenerimaanIndex({ penerimaan, produk }: Props) {
    const { errors } = usePage().props as {
        errors: Record<string, string>;
    };

    const [tanggal, setTanggal] = useState(sekarangLokal());
    const [keterangan, setKeterangan] = useState('');
    const [item, setItem] = useState<BarisItem[]>([barisKosong()]);
    const [processing, setProcessing] = useState(false);

    // Ringkasan kecil untuk banner (dihitung dari data yang sudah ada)
    const totalUnit = penerimaan.reduce(
        (jumlah, p) =>
            jumlah + p.detail.reduce((sub, d) => sub + Number(d.jumlah_masuk), 0),
        0,
    );

    function ubahBaris(index: number, nama: keyof BarisItem, nilai: string) {
        setItem((lama) =>
            lama.map((b, i) => (i === index ? { ...b, [nama]: nilai } : b)),
        );
    }

    function tambahBaris() {
        setItem((lama) => [...lama, barisKosong()]);
    }

    function hapusBaris(index: number) {
        setItem((lama) =>
            lama.length === 1 ? lama : lama.filter((_, i) => i !== index),
        );
    }

    function simpan(e: FormEvent) {
        e.preventDefault();

        router.post(
            '/admin/penerimaan',
            { tanggal_penerimaan: tanggal, keterangan, item },
            {
                preserveScroll: true,
                onStart: () => setProcessing(true),
                onFinish: () => setProcessing(false),
                onSuccess: () => {
                    setTanggal(sekarangLokal());
                    setKeterangan('');
                    setItem([barisKosong()]);
                },
            },
        );
    }

    return (
        <>
            <Head title="Penerimaan Produk">
                <link rel="preconnect" href="https://fonts.googleapis.com" />
                <link
                    href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@500;600&display=swap"
                    rel="stylesheet"
                />
            </Head>

            <div className="relative flex min-h-full flex-1 flex-col overflow-clip">
                <div className="relative z-10 flex flex-col gap-6 p-4 md:p-6">
                    {/* ===== Banner judul halaman ===== */}
                    <div
                        className="relative overflow-hidden rounded-2xl border border-white/70 p-6 shadow-lg shadow-[#C96476]/10 backdrop-blur-xl md:p-8"
                        style={{
                            background:
                                'linear-gradient(135deg, rgba(253,243,245,0.88) 0%, rgba(249,225,230,0.82) 55%, rgba(241,201,209,0.78) 100%)',
                        }}
                    >
                        <div className="pointer-events-none absolute -top-16 -right-10 size-64 rounded-full bg-white/50 blur-2xl" />

                        <div className="relative flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
                            <div className="flex items-center gap-4">
                                <div
                                    className="flex size-14 shrink-0 items-center justify-center rounded-2xl text-white shadow-lg shadow-[#C96476]/25"
                                    style={{
                                        background: `linear-gradient(135deg, #E3A5B3, ${mawar})`,
                                    }}
                                >
                                    <PackagePlus className="size-7" />
                                </div>
                                <div>
                                    <p className="text-[11px] font-medium tracking-[0.2em] text-[#993C4E] uppercase">
                                        Pro Beauty &bull; Stok Masuk
                                    </p>
                                    <h1
                                        className="text-3xl leading-tight text-[#3A2A2F] md:text-4xl"
                                        style={serif}
                                    >
                                        Penerimaan Produk
                                    </h1>
                                    <p className="mt-1 text-sm text-[#7A5F66]">
                                        Catat setiap produk yang masuk agar stok
                                        toko selalu bertambah dengan benar.
                                    </p>
                                </div>
                            </div>

                            <div className="grid grid-cols-3 gap-3">
                                <div className="rounded-xl bg-white/70 px-4 py-3 text-center ring-1 ring-white/80 backdrop-blur">
                                    <div className="text-2xl text-[#3A2A2F]" style={serif}>
                                        {penerimaan.length}
                                    </div>
                                    <div className="text-[11px] text-[#7A5F66]">
                                        Pencatatan
                                    </div>
                                </div>
                                <div className="rounded-xl bg-white/70 px-4 py-3 text-center ring-1 ring-white/80 backdrop-blur">
                                    <div className="text-2xl text-[#3A2A2F]" style={serif}>
                                        {totalUnit}
                                    </div>
                                    <div className="text-[11px] text-[#7A5F66]">
                                        Total unit masuk
                                    </div>
                                </div>
                                <div className="rounded-xl bg-white/70 px-4 py-3 text-center ring-1 ring-white/80 backdrop-blur">
                                    <div className="text-2xl text-[#3A2A2F]" style={serif}>
                                        {produk.length}
                                    </div>
                                    <div className="text-[11px] text-[#7A5F66]">
                                        Produk tersedia
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* ===== Formulir + panduan ===== */}
                    <div className="grid items-start gap-6 xl:grid-cols-[minmax(0,1fr)_20rem]">
                        <form
                            onSubmit={simpan}
                            className={`grid gap-6 p-5 md:p-7 ${kartuKaca}`}
                        >
                            <div className="flex items-center gap-3">
                                <div className="flex size-9 items-center justify-center rounded-xl bg-[#FBEAEE] text-[#C96476]">
                                    <ClipboardList className="size-5" />
                                </div>
                                <h2 className="text-2xl text-[#3A2A2F]" style={serif}>
                                    Catat penerimaan produk
                                </h2>
                            </div>

                            {/* Langkah 1 */}
                            <div className="grid gap-4">
                                <div className="flex items-center gap-2 text-xs font-medium tracking-wide text-[#993C4E] uppercase">
                                    <span className="flex size-5 items-center justify-center rounded-full bg-[#C96476] text-[10px] text-white">
                                        1
                                    </span>
                                    Informasi penerimaan
                                </div>

                                <div className="grid gap-4 md:grid-cols-2">
                                    <div className="grid gap-2">
                                        <Label htmlFor="tanggal">
                                            Tanggal penerimaan
                                        </Label>
                                        <Input
                                            id="tanggal"
                                            type="datetime-local"
                                            value={tanggal}
                                            onChange={(e) => setTanggal(e.target.value)}
                                            className={gayaInput}
                                        />
                                        <InputError message={errors.tanggal_penerimaan} />
                                    </div>

                                    <div className="grid gap-2">
                                        <Label htmlFor="keterangan">
                                            Keterangan (boleh kosong)
                                        </Label>
                                        <Input
                                            id="keterangan"
                                            value={keterangan}
                                            onChange={(e) =>
                                                setKeterangan(e.target.value)
                                            }
                                            placeholder="Contoh: Barang dari supplier A"
                                            className={gayaInput}
                                        />
                                        <InputError message={errors.keterangan} />
                                    </div>
                                </div>
                            </div>

                            {/* Langkah 2 */}
                            <div className="grid gap-3">
                                <div className="flex items-center gap-2 text-xs font-medium tracking-wide text-[#993C4E] uppercase">
                                    <span className="flex size-5 items-center justify-center rounded-full bg-[#C96476] text-[10px] text-white">
                                        2
                                    </span>
                                    Produk yang diterima
                                </div>

                                {item.map((b, i) => (
                                    <div
                                        key={i}
                                        className="relative grid gap-4 overflow-hidden rounded-2xl border border-[#F1DADF] bg-white/60 p-4 pl-6"
                                    >
                                        <div
                                            className="absolute inset-y-0 left-0 w-1.5"
                                            style={{
                                                background: `linear-gradient(to bottom, #E3A5B3, ${mawar})`,
                                            }}
                                        />

                                        <div className="flex items-center justify-between">
                                            <span className="text-sm font-medium text-[#993C4E]">
                                                <span className="flex items-center gap-3">
    <FotoProduk
        nama={
            produk.find((p) => String(p.id_produk) === b.id_produk)
                ?.nama_produk
        }
        ukuran="size-10"
    />
    Produk #{i + 1}
</span>
                                            </span>
                                            <Button
                                                type="button"
                                                variant="outline"
                                                size="sm"
                                                onClick={() => hapusBaris(i)}
                                                disabled={item.length === 1}
                                                className="rounded-lg border-[#EBD3D8] bg-white text-[#993C4E] hover:bg-[#FBEAEE] hover:text-[#993C4E]"
                                            >
                                                <Trash2 className="size-4" />
                                                Hapus baris
                                            </Button>
                                        </div>

                                        <div className="grid gap-1">
                                            <Label htmlFor={`produk-${i}`}>Produk</Label>
                                            <select
                                                id={`produk-${i}`}
                                                value={b.id_produk}
                                                onChange={(e) =>
                                                    ubahBaris(i, 'id_produk', e.target.value)
                                                }
                                                className={gayaSelect}
                                            >
                                                <option value="">Pilih produk</option>
                                                {produk.map((p) => (
                                                    <option
                                                        key={p.id_produk}
                                                        value={p.id_produk}
                                                    >
                                                        {p.kode_produk} - {p.nama_produk}
                                                    </option>
                                                ))}
                                            </select>
                                            <InputError
                                                message={errors[`item.${i}.id_produk`]}
                                            />
                                        </div>

                                        <div className="grid gap-3 sm:grid-cols-[10rem_1fr]">
                                            <div className="grid gap-1">
                                                <Label htmlFor={`jumlah-${i}`}>Jumlah</Label>
                                                <Input
                                                    id={`jumlah-${i}`}
                                                    type="number"
                                                    min={1}
                                                    inputMode="numeric"
                                                    value={b.jumlah_masuk}
                                                    onChange={(e) =>
                                                        ubahBaris(
                                                            i,
                                                            'jumlah_masuk',
                                                            e.target.value,
                                                        )
                                                    }
                                                    onFocus={(e) => e.target.select()}
                                                    placeholder="Contoh: 20"
                                                    className={gayaInput}
                                                />
                                                <InputError
                                                    message={errors[`item.${i}.jumlah_masuk`]}
                                                />
                                            </div>

                                            <div className="grid gap-1">
                                                <Label htmlFor={`catatan-${i}`}>
                                                    Catatan (boleh kosong)
                                                </Label>
                                                <Input
                                                    id={`catatan-${i}`}
                                                    value={b.catatan}
                                                    onChange={(e) =>
                                                        ubahBaris(i, 'catatan', e.target.value)
                                                    }
                                                    placeholder="Contoh: Kemasan baru"
                                                    className={gayaInput}
                                                />
                                            </div>
                                        </div>
                                    </div>
                                ))}

                                <InputError message={errors.item} />

                                <div>
                                    <Button
                                        type="button"
                                        variant="outline"
                                        onClick={tambahBaris}
                                        className="h-11 rounded-xl border-dashed border-[#C96476]/50 bg-white/80 px-5 text-[#993C4E] hover:bg-[#FBEAEE] hover:text-[#993C4E]"
                                    >
                                        <Plus className="size-4" />
                                        Tambah produk
                                    </Button>
                                </div>
                            </div>

                            <div className="border-t border-[#F1DADF] pt-5">
                                <Button
                                    type="submit"
                                    disabled={processing}
                                    className="h-12 rounded-xl px-8 text-sm font-medium text-white shadow-lg shadow-[#C96476]/30 transition hover:opacity-90"
                                    style={{ background: mawar }}
                                >
                                    <Save className="size-4" />
                                    {processing ? 'Menyimpan...' : 'Simpan penerimaan'}
                                </Button>
                            </div>
                        </form>

                        {/* Panduan singkat */}
                        <aside className="grid gap-6 xl:sticky xl:top-4">
                            <div className={`p-5 ${kartuKaca}`}>
                                <div className="mb-3 flex items-center gap-2">
                                    <Boxes className="size-5 text-[#C96476]" />
                                    <h3 className="text-xl text-[#3A2A2F]" style={serif}>
                                        Panduan singkat
                                    </h3>
                                </div>
                                <ol className="grid gap-3 text-sm text-[#5E4A50]">
                                    <li className="flex gap-3">
                                        <span className="flex size-6 shrink-0 items-center justify-center rounded-full bg-[#FBEAEE] text-xs font-medium text-[#993C4E]">
                                            1
                                        </span>
                                        Pilih tanggal penerimaan barang.
                                    </li>
                                    <li className="flex gap-3">
                                        <span className="flex size-6 shrink-0 items-center justify-center rounded-full bg-[#FBEAEE] text-xs font-medium text-[#993C4E]">
                                            2
                                        </span>
                                        Pilih produk dan isi jumlah yang masuk.
                                    </li>
                                    <li className="flex gap-3">
                                        <span className="flex size-6 shrink-0 items-center justify-center rounded-full bg-[#FBEAEE] text-xs font-medium text-[#993C4E]">
                                            3
                                        </span>
                                        Periksa kembali, lalu simpan penerimaan.
                                    </li>
                                </ol>
                            </div>
                        </aside>
                    </div>

                    {/* ===== Riwayat penerimaan ===== */}
                    <div className={`overflow-hidden ${kartuKaca}`}>
                        <div className="flex items-center justify-between border-b border-[#F1DADF] px-5 py-4">
                            <h2 className="text-2xl text-[#3A2A2F]" style={serif}>
                                Riwayat penerimaan
                            </h2>
                            <span className="rounded-full bg-[#FBEAEE] px-3 py-1 text-xs font-medium text-[#993C4E]">
                                {penerimaan.length} catatan
                            </span>
                        </div>

                        <div className="overflow-x-auto">
                            <table className="w-full text-left text-sm">
                                <thead className="bg-[#FDF3F5]/80 text-[11px] tracking-wider text-[#993C4E] uppercase">
                                    <tr>
                                        <th className="px-5 py-3 font-medium">Nomor</th>
                                        <th className="px-5 py-3 font-medium">Tanggal</th>
                                        <th className="px-5 py-3 font-medium">
                                            Dicatat oleh
                                        </th>
                                        <th className="px-5 py-3 font-medium">
                                            Isi penerimaan
                                        </th>
                                        <th className="px-5 py-3 font-medium">
                                            Keterangan
                                        </th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {penerimaan.length === 0 && (
                                        <tr>
                                            <td
                                                colSpan={5}
                                                className="px-5 py-12 text-center text-[#7A5F66]"
                                            >
                                                <PackagePlus className="mx-auto mb-2 size-8 text-[#E3A5B3]" />
                                                Belum ada penerimaan.
                                            </td>
                                        </tr>
                                    )}
                                    {penerimaan.map((p) => (
                                        <tr
                                            key={p.id_penerimaan}
                                            className="border-b border-[#F7E9EC] align-top transition-colors last:border-0 hover:bg-white/60"
                                        >
                                            <td className="px-5 py-4 font-medium text-[#3A2A2F]">
                                                {p.nomor_penerimaan}
                                            </td>
                                            <td className="px-5 py-4 text-[#5E4A50]">
                                                {new Date(
                                                    p.tanggal_penerimaan,
                                                ).toLocaleString('id-ID')}
                                            </td>
                                            <td className="px-5 py-4 text-[#5E4A50]">
                                                {p.user?.name ?? '-'}
                                            </td>
                                            <td className="px-5 py-4">
                                                <div className="flex flex-wrap gap-2">
                                                    {p.detail.map((d) => (
                                                        <span
                                                            key={d.id_detail_penerimaan}
                                                            className="inline-flex items-center rounded-lg bg-[#FBEAEE] px-2.5 py-1 text-xs text-[#6E3340]"
                                                        >
                                                            <FotoProduk
    nama={d.produk?.nama_produk}
    ukuran="size-6"
    className="mr-2"
/>
{d.produk?.nama_produk} &times;{' '}
                                                            {d.jumlah_masuk} {d.produk?.satuan}
                                                        </span>
                                                    ))}
                                                </div>
                                            </td>
                                            <td className="px-5 py-4 text-[#5E4A50]">
                                                {p.keterangan ?? '-'}
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </div>
                </div>
            </div>
        </>
    );
}

PenerimaanIndex.layout = {
    breadcrumbs: [
        {
            title: 'Penerimaan Produk',
            href: '/admin/penerimaan',
        },
    ],
};