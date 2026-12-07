import { Head, router, usePage } from '@inertiajs/react';
import { useState } from 'react';
import type { FormEvent } from 'react';
import InputError from '@/components/input-error';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';

type KategoriItem = {
    id_kategori: number;
    nama_kategori: string;
};

type ProdukItem = {
    id_produk: number;
    id_kategori: number;
    kode_produk: string;
    nama_produk: string;
    merek: string;
    satuan: string;
    harga_beli: string;
    stok_saat_ini: number;
    stok_minimum: number;
    status_produk: boolean;
    kategori: KategoriItem | null;
};

type Props = {
    produk: ProdukItem[];
    kategori: KategoriItem[];
    bisaKelola: boolean;
};

const formAwal = {
    id_kategori: '',
    kode_produk: '',
    nama_produk: '',
    merek: '',
    satuan: '',
    harga_beli: '',
    stok_minimum: '0',
    status_produk: '1',
};

function rupiah(nilai: string | number) {
    return new Intl.NumberFormat('id-ID', {
        style: 'currency',
        currency: 'IDR',
        maximumFractionDigits: 0,
    }).format(Number(nilai));
}

export default function ProdukIndex({ produk, kategori, bisaKelola }: Props) {
    const { errors } = usePage().props as {
        errors: Record<string, string>;
    };

    const [form, setForm] = useState(formAwal);
    const [editId, setEditId] = useState<number | null>(null);
    const [processing, setProcessing] = useState(false);

    function ubahIsi(nama: string, nilai: string) {
        setForm((lama) => ({ ...lama, [nama]: nilai }));
    }

    function kosongkanForm() {
        setForm(formAwal);
        setEditId(null);
    }

    function simpan(e: FormEvent) {
        e.preventDefault();

        const data = {
            ...form,
            status_produk: form.status_produk === '1',
        };
        const opsi = {
            preserveScroll: true,
            onStart: () => setProcessing(true),
            onFinish: () => setProcessing(false),
            onSuccess: kosongkanForm,
        };

        if (editId === null) {
            router.post('/admin/produk', data, opsi);
        } else {
            router.put(`/admin/produk/${editId}`, data, opsi);
        }
    }

    function ubah(p: ProdukItem) {
        setEditId(p.id_produk);
        setForm({
            id_kategori: String(p.id_kategori),
            kode_produk: p.kode_produk,
            nama_produk: p.nama_produk,
            merek: p.merek,
            satuan: p.satuan,
            harga_beli: String(Math.round(Number(p.harga_beli))),
            stok_minimum: String(p.stok_minimum),
            status_produk: p.status_produk ? '1' : '0',
        });
        window.scrollTo({ top: 0, behavior: 'smooth' });
    }

    function hapus(p: ProdukItem) {
        if (confirm(`Hapus produk "${p.nama_produk}"?`)) {
            router.delete(`/admin/produk/${p.id_produk}`, {
                preserveScroll: true,
            });
        }
    }

    const kolomForm: { nama: keyof typeof formAwal; label: string; tipe?: string; placeholder?: string }[] = [
        { nama: 'kode_produk', label: 'Kode produk', placeholder: 'Contoh: SRM-001' },
        { nama: 'nama_produk', label: 'Nama produk', placeholder: 'Contoh: Serum Vitamin C' },
        { nama: 'merek', label: 'Merek', placeholder: 'Contoh: Pro Beauty' },
        { nama: 'satuan', label: 'Satuan', placeholder: 'Contoh: pcs' },
        { nama: 'harga_beli', label: 'Harga beli (Rp)', tipe: 'number', placeholder: '50000' },
        { nama: 'stok_minimum', label: 'Stok minimum', tipe: 'number', placeholder: '5' },
    ];

    return (
        <>
            <Head title="Produk" />

            <div className="flex flex-col gap-6 p-4">
                {bisaKelola && (
                    <form
                        onSubmit={simpan}
                        className="grid max-w-3xl gap-4 rounded-xl border p-4"
                    >
                        <h2 className="text-lg font-semibold">
                            {editId === null ? 'Tambah produk' : 'Ubah produk'}
                        </h2>

                        <div className="grid gap-4 md:grid-cols-2">
                            <div className="grid gap-2">
                                <Label htmlFor="id_kategori">Kategori</Label>
                                <select
                                    id="id_kategori"
                                    value={form.id_kategori}
                                    onChange={(e) => ubahIsi('id_kategori', e.target.value)}
                                    className="h-9 rounded-md border bg-transparent px-3 text-sm"
                                >
                                    <option value="">Pilih kategori</option>
                                    {kategori.map((k) => (
                                        <option key={k.id_kategori} value={k.id_kategori}>
                                            {k.nama_kategori}
                                        </option>
                                    ))}
                                </select>
                                <InputError message={errors.id_kategori} />
                            </div>

                            {kolomForm.map((k) => (
                                <div key={k.nama} className="grid gap-2">
                                    <Label htmlFor={k.nama}>{k.label}</Label>
                                    <Input
                                        id={k.nama}
                                        type={k.tipe ?? 'text'}
                                        value={form[k.nama]}
                                        onChange={(e) => ubahIsi(k.nama, e.target.value)}
                                        placeholder={k.placeholder}
                                    />
                                    <InputError message={errors[k.nama]} />
                                </div>
                            ))}

                            <div className="grid gap-2">
                                <Label htmlFor="status_produk">Status</Label>
                                <select
                                    id="status_produk"
                                    value={form.status_produk}
                                    onChange={(e) => ubahIsi('status_produk', e.target.value)}
                                    className="h-9 rounded-md border bg-transparent px-3 text-sm"
                                >
                                    <option value="1">Aktif</option>
                                    <option value="0">Nonaktif</option>
                                </select>
                                <InputError message={errors.status_produk} />
                            </div>
                        </div>

                        <p className="text-sm text-muted-foreground">
                            Stok awal otomatis 0. Stok bertambah lewat penerimaan produk
                            dan berkurang lewat pengeluaran produk.
                        </p>

                        <div className="flex gap-2">
                            <Button type="submit" disabled={processing}>
                                {editId === null ? 'Simpan' : 'Simpan perubahan'}
                            </Button>
                            {editId !== null && (
                                <Button type="button" variant="outline" onClick={kosongkanForm}>
                                    Batal
                                </Button>
                            )}
                        </div>
                    </form>
                )}

                <InputError message={errors.hapus} />

                <div className="overflow-x-auto rounded-xl border">
                    <table className="w-full text-left text-sm">
                        <thead className="border-b bg-muted/50">
                            <tr>
                                <th className="p-3">Kode</th>
                                <th className="p-3">Nama produk</th>
                                <th className="p-3">Kategori</th>
                                <th className="p-3">Merek</th>
                                <th className="p-3">Harga beli</th>
                                <th className="p-3">Stok</th>
                                <th className="p-3">Status</th>
                                {bisaKelola && <th className="p-3">Aksi</th>}
                            </tr>
                        </thead>
                        <tbody>
                            {produk.length === 0 && (
                                <tr>
                                    <td colSpan={8} className="p-3 text-muted-foreground">
                                        Belum ada produk.
                                    </td>
                                </tr>
                            )}
                            {produk.map((p) => {
                                const menipis = p.stok_saat_ini <= p.stok_minimum;

                                return (
                                    <tr key={p.id_produk} className="border-b last:border-0">
                                        <td className="p-3">{p.kode_produk}</td>
                                        <td className="p-3">{p.nama_produk}</td>
                                        <td className="p-3">{p.kategori?.nama_kategori ?? '-'}</td>
                                        <td className="p-3">{p.merek}</td>
                                        <td className="p-3">{rupiah(p.harga_beli)}</td>
                                        <td className="p-3">
                                            <span className={menipis ? 'font-semibold text-red-600' : ''}>
                                                {p.stok_saat_ini} {p.satuan}
                                            </span>
                                            {menipis && (
                                                <span className="ml-2 rounded bg-red-100 px-2 py-0.5 text-xs text-red-700">
                                                    Menipis
                                                </span>
                                            )}
                                        </td>
                                        <td className="p-3">
                                            {p.status_produk ? 'Aktif' : 'Nonaktif'}
                                        </td>
                                        {bisaKelola && (
                                            <td className="flex gap-2 p-3">
                                                <Button size="sm" variant="outline" onClick={() => ubah(p)}>
                                                    Ubah
                                                </Button>
                                                <Button size="sm" variant="destructive" onClick={() => hapus(p)}>
                                                    Hapus
                                                </Button>
                                            </td>
                                        )}
                                    </tr>
                                );
                            })}
                        </tbody>
                    </table>
                </div>
            </div>
        </>
    );
}

ProdukIndex.layout = {
    breadcrumbs: [
        {
            title: 'Produk',
            href: '/produk',
        },
    ],
};