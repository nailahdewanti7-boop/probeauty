import { Head, router } from '@inertiajs/react';
import { Label } from '@/components/ui/label';
import { FotoProduk } from '@/components/foto-produk';

type Riwayat = {
    id_riwayat: number;
    tanggal_perubahan: string;
    jenis_perubahan: 'masuk' | 'keluar';
    jumlah_perubahan: number;
    stok_sebelum: number;
    stok_sesudah: number;
    keterangan: string | null;
    produk: {
        kode_produk: string;
        nama_produk: string;
        satuan: string;
    } | null;
    user: { name: string } | null;
};

type Props = {
    riwayat: Riwayat[];
    produk: { id_produk: number; kode_produk: string; nama_produk: string }[];
    filter: { id_produk: string; jenis: string };
};

export default function RiwayatStokIndex({ riwayat, produk, filter }: Props) {
    function terapkan(perubahan: Partial<Props['filter']>) {
        router.get(
            '/riwayat-stok',
            { ...filter, ...perubahan },
            { preserveState: true, preserveScroll: true, replace: true },
        );
    }

    return (
        <>
            <Head title="Riwayat Stok" />

            <div className="flex flex-col gap-6 p-4">
                <div className="grid max-w-2xl gap-4 rounded-xl border p-4 md:grid-cols-2">
                    <div className="grid gap-2">
                        <Label htmlFor="filter-produk">Produk</Label>
                        <select
                            id="filter-produk"
                            value={filter.id_produk}
                            onChange={(e) => terapkan({ id_produk: e.target.value })}
                            className="h-9 rounded-md border bg-transparent px-3 text-sm"
                        >
                            <option value="">Semua produk</option>
                            {produk.map((p) => (
                                <option key={p.id_produk} value={p.id_produk}>
                                    {p.kode_produk} - {p.nama_produk}
                                </option>
                            ))}
                        </select>
                    </div>

                    <div className="grid gap-2">
                        <Label htmlFor="filter-jenis">Jenis perubahan</Label>
                        <select
                            id="filter-jenis"
                            value={filter.jenis}
                            onChange={(e) => terapkan({ jenis: e.target.value })}
                            className="h-9 rounded-md border bg-transparent px-3 text-sm"
                        >
                            <option value="">Semua</option>
                            <option value="masuk">Masuk</option>
                            <option value="keluar">Keluar</option>
                        </select>
                    </div>
                </div>

                <p className="text-sm text-muted-foreground">
                    Menampilkan maksimal 100 catatan terbaru.
                </p>

                <div className="overflow-x-auto rounded-xl border">
                    <table className="w-full text-left text-sm">
                        <thead className="border-b bg-muted/50">
                            <tr>
                                <th className="p-3">Tanggal</th>
                                <th className="p-3">Produk</th>
                                <th className="p-3">Jenis</th>
                                <th className="p-3">Jumlah</th>
                                <th className="p-3">Stok sebelum</th>
                                <th className="p-3">Stok sesudah</th>
                                <th className="p-3">Oleh</th>
                                <th className="p-3">Keterangan</th>
                            </tr>
                        </thead>
                        <tbody>
                            {riwayat.length === 0 && (
                                <tr>
                                    <td colSpan={8} className="p-3 text-muted-foreground">
                                        Belum ada riwayat stok.
                                    </td>
                                </tr>
                            )}
                            {riwayat.map((r) => (
                                <tr key={r.id_riwayat} className="border-b last:border-0">
                                    <td className="p-3">
                                        {new Date(r.tanggal_perubahan).toLocaleString('id-ID')}
                                    </td>
                                    <td className="p-3">
                                        <div className="flex items-center gap-3">
    <FotoProduk nama={r.produk?.nama_produk} />
    <span>{r.produk?.nama_produk ?? '-'}</span>
</div>
                                    </td>
                                    <td className="p-3">
                                        <span
                                            className={
                                                r.jenis_perubahan === 'masuk'
                                                    ? 'rounded bg-green-100 px-2 py-0.5 text-xs text-green-700'
                                                    : 'rounded bg-orange-100 px-2 py-0.5 text-xs text-orange-700'
                                            }
                                        >
                                            {r.jenis_perubahan === 'masuk' ? 'Masuk' : 'Keluar'}
                                        </span>
                                    </td>
                                    <td className="p-3">
                                        {r.jenis_perubahan === 'masuk' ? '+' : '-'}
                                        {r.jumlah_perubahan} {r.produk?.satuan}
                                    </td>
                                    <td className="p-3">{r.stok_sebelum}</td>
                                    <td className="p-3">{r.stok_sesudah}</td>
                                    <td className="p-3">{r.user?.name ?? '-'}</td>
                                    <td className="p-3">{r.keterangan ?? '-'}</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </>
    );
}

RiwayatStokIndex.layout = {
    breadcrumbs: [
        {
            title: 'Riwayat Stok',
            href: '/riwayat-stok',
        },
    ],
};