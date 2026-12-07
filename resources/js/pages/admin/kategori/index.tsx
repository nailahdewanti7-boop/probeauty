import { Head, router, usePage } from '@inertiajs/react';
import { useState } from 'react';
import type { FormEvent } from 'react';
import InputError from '@/components/input-error';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';

type Kategori = {
    id_kategori: number;
    nama_kategori: string;
    deskripsi: string | null;
    produk_count: number;
};

type Props = {
    kategori: Kategori[];
};

export default function KategoriIndex({ kategori }: Props) {
    const { errors } = usePage().props as {
        errors: Record<string, string>;
    };

    const [editId, setEditId] = useState<number | null>(null);
    const [nama, setNama] = useState('');
    const [deskripsi, setDeskripsi] = useState('');
    const [processing, setProcessing] = useState(false);

    function kosongkanForm() {
        setEditId(null);
        setNama('');
        setDeskripsi('');
    }

    function simpan(e: FormEvent) {
        e.preventDefault();

        const data = { nama_kategori: nama, deskripsi };
        const opsi = {
            preserveScroll: true,
            onStart: () => setProcessing(true),
            onFinish: () => setProcessing(false),
            onSuccess: kosongkanForm,
        };

        if (editId === null) {
            router.post('/admin/kategori', data, opsi);
        } else {
            router.put(`/admin/kategori/${editId}`, data, opsi);
        }
    }

    function ubah(k: Kategori) {
        setEditId(k.id_kategori);
        setNama(k.nama_kategori);
        setDeskripsi(k.deskripsi ?? '');
    }

    function hapus(k: Kategori) {
        if (confirm(`Hapus kategori "${k.nama_kategori}"?`)) {
            router.delete(`/admin/kategori/${k.id_kategori}`, {
                preserveScroll: true,
            });
        }
    }

    return (
        <>
            <Head title="Kategori Produk" />

            <div className="flex flex-col gap-6 p-4">
                <form
                    onSubmit={simpan}
                    className="grid max-w-xl gap-4 rounded-xl border p-4"
                >
                    <h2 className="text-lg font-semibold">
                        {editId === null ? 'Tambah kategori' : 'Ubah kategori'}
                    </h2>

                    <div className="grid gap-2">
                        <Label htmlFor="nama_kategori">Nama kategori</Label>
                        <Input
                            id="nama_kategori"
                            value={nama}
                            onChange={(e) => setNama(e.target.value)}
                            placeholder="Contoh: Serum"
                        />
                        <InputError message={errors.nama_kategori} />
                    </div>

                    <div className="grid gap-2">
                        <Label htmlFor="deskripsi">Deskripsi (boleh kosong)</Label>
                        <Input
                            id="deskripsi"
                            value={deskripsi}
                            onChange={(e) => setDeskripsi(e.target.value)}
                            placeholder="Keterangan singkat"
                        />
                        <InputError message={errors.deskripsi} />
                    </div>

                    <div className="flex gap-2">
                        <Button type="submit" disabled={processing}>
                            {editId === null ? 'Simpan' : 'Simpan perubahan'}
                        </Button>
                        {editId !== null && (
                            <Button
                                type="button"
                                variant="outline"
                                onClick={kosongkanForm}
                            >
                                Batal
                            </Button>
                        )}
                    </div>
                </form>

                <InputError message={errors.hapus} />

                <div className="overflow-x-auto rounded-xl border">
                    <table className="w-full text-left text-sm">
                        <thead className="border-b bg-muted/50">
                            <tr>
                                <th className="p-3">Nama kategori</th>
                                <th className="p-3">Deskripsi</th>
                                <th className="p-3">Jumlah produk</th>
                                <th className="p-3">Aksi</th>
                            </tr>
                        </thead>
                        <tbody>
                            {kategori.length === 0 && (
                                <tr>
                                    <td
                                        colSpan={4}
                                        className="p-3 text-muted-foreground"
                                    >
                                        Belum ada kategori.
                                    </td>
                                </tr>
                            )}
                            {kategori.map((k) => (
                                <tr key={k.id_kategori} className="border-b last:border-0">
                                    <td className="p-3">{k.nama_kategori}</td>
                                    <td className="p-3">{k.deskripsi ?? '-'}</td>
                                    <td className="p-3">{k.produk_count}</td>
                                    <td className="flex gap-2 p-3">
                                        <Button
                                            size="sm"
                                            variant="outline"
                                            onClick={() => ubah(k)}
                                        >
                                            Ubah
                                        </Button>
                                        <Button
                                            size="sm"
                                            variant="destructive"
                                            onClick={() => hapus(k)}
                                        >
                                            Hapus
                                        </Button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </>
    );
}

KategoriIndex.layout = {
    breadcrumbs: [
        {
            title: 'Kategori Produk',
            href: '/admin/kategori',
        },
    ],
};