import { Head, router, usePage } from '@inertiajs/react';
import { useState } from 'react';
import type { FormEvent } from 'react';
import InputError from '@/components/input-error';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';

type Baris = {
    id_produk: number;
    kode_produk: string;
    nama_produk: string;
    kategori: string | null;
    satuan: string;
    stok_awal: number;
    masuk: number;
    keluar: number;
    stok_akhir: number;
};

type Props = {
    baris: Baris[];
    filter: { dari: string; sampai: string };
};

function tanggalIndonesia(iso: string) {
    return new Date(iso + 'T00:00:00').toLocaleDateString('id-ID', {
        day: 'numeric',
        month: 'long',
        year: 'numeric',
    });
}

export default function LaporanPersediaanIndex({ baris, filter }: Props) {
    const { errors } = usePage().props as {
        errors: Record<string, string>;
    };

    const [dari, setDari] = useState(filter.dari);
    const [sampai, setSampai] = useState(filter.sampai);

    function tampilkan(e: FormEvent) {
        e.preventDefault();
        router.get(
            '/laporan-persediaan',
            { dari, sampai },
            { preserveState: true, preserveScroll: true },
        );
    }

    const total = baris.reduce(
        (jumlah, b) => ({
            masuk: jumlah.masuk + b.masuk,
            keluar: jumlah.keluar + b.keluar,
            stok_akhir: jumlah.stok_akhir + b.stok_akhir,
        }),
        { masuk: 0, keluar: 0, stok_akhir: 0 },
    );

    return (
        <>
            <Head title="Laporan Persediaan" />

            <style>{`
                @media print {
                    [data-slot="sidebar"],
                    [data-slot="sidebar-container"],
                    [data-slot="sidebar-gap"],
                    header {
                        display: none !important;
                    }
                }
            `}</style>

            <div className="flex flex-col gap-6 p-4">
                <form
                    onSubmit={tampilkan}
                    className="grid max-w-2xl gap-4 rounded-xl border p-4 print:hidden md:grid-cols-[1fr_1fr_auto]"
                >
                    <div className="grid gap-2">
                        <Label htmlFor="dari">Dari tanggal</Label>
                        <Input
                            id="dari"
                            type="date"
                            value={dari}
                            onChange={(e) => setDari(e.target.value)}
                        />
                        <InputError message={errors.dari} />
                    </div>

                    <div className="grid gap-2">
                        <Label htmlFor="sampai">Sampai tanggal</Label>
                        <Input
                            id="sampai"
                            type="date"
                            value={sampai}
                            onChange={(e) => setSampai(e.target.value)}
                        />
                        <InputError message={errors.sampai} />
                    </div>

                    <div className="flex items-end gap-2">
                        <Button type="submit">Tampilkan</Button>
                        <Button
                            type="button"
                            variant="outline"
                            onClick={() => window.print()}
                        >
                            Cetak
                        </Button>
                    </div>
                </form>

                <div>
                    <h1 className="text-xl font-bold">Laporan Persediaan Produk</h1>
                    <p className="text-sm text-muted-foreground">
                        Toko Skincare Pro Beauty &middot; Periode{' '}
                        {tanggalIndonesia(filter.dari)} sampai{' '}
                        {tanggalIndonesia(filter.sampai)}
                    </p>
                </div>

                <div className="overflow-x-auto rounded-xl border">
                    <table className="w-full text-left text-sm">
                        <thead className="border-b bg-muted/50">
                            <tr>
                                <th className="p-3">Kode</th>
                                <th className="p-3">Nama produk</th>
                                <th className="p-3">Kategori</th>
                                <th className="p-3 text-right">Stok awal</th>
                                <th className="p-3 text-right">Masuk</th>
                                <th className="p-3 text-right">Keluar</th>
                                <th className="p-3 text-right">Stok akhir</th>
                                <th className="p-3">Satuan</th>
                            </tr>
                        </thead>
                        <tbody>
                            {baris.length === 0 && (
                                <tr>
                                    <td colSpan={8} className="p-3 text-muted-foreground">
                                        Belum ada produk.
                                    </td>
                                </tr>
                            )}
                            {baris.map((b) => (
                                <tr key={b.id_produk} className="border-b last:border-0">
                                    <td className="p-3">{b.kode_produk}</td>
                                    <td className="p-3">{b.nama_produk}</td>
                                    <td className="p-3">{b.kategori ?? '-'}</td>
                                    <td className="p-3 text-right">{b.stok_awal}</td>
                                    <td className="p-3 text-right text-green-700">
                                        {b.masuk}
                                    </td>
                                    <td className="p-3 text-right text-orange-700">
                                        {b.keluar}
                                    </td>
                                    <td className="p-3 text-right font-semibold">
                                        {b.stok_akhir}
                                    </td>
                                    <td className="p-3">{b.satuan}</td>
                                </tr>
                            ))}
                        </tbody>
                        {baris.length > 0 && (
                            <tfoot className="border-t bg-muted/50 font-semibold">
                                <tr>
                                    <td className="p-3" colSpan={4}>
                                        Total
                                    </td>
                                    <td className="p-3 text-right">{total.masuk}</td>
                                    <td className="p-3 text-right">{total.keluar}</td>
                                    <td className="p-3 text-right">{total.stok_akhir}</td>
                                    <td className="p-3"></td>
                                </tr>
                            </tfoot>
                        )}
                    </table>
                </div>
            </div>
        </>
    );
}

LaporanPersediaanIndex.layout = {
    breadcrumbs: [
        {
            title: 'Laporan Persediaan',
            href: '/laporan-persediaan',
        },
    ],
};