<?php

namespace App\Http\Controllers;

use App\Models\KategoriProduk;
use App\Models\Produk;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Validation\Rule;
use Inertia\Inertia;
use Inertia\Response;

class ProdukController extends Controller
{
    public function index(Request $request): Response
    {
        return Inertia::render('produk/index', [
            'produk' => Produk::with('kategori:id_kategori,nama_kategori')
                ->orderBy('nama_produk')
                ->get(),
            'kategori' => KategoriProduk::orderBy('nama_kategori')
                ->get(['id_kategori', 'nama_kategori']),
            'bisaKelola' => $request->user()->role === 'admin',
        ]);
    }

    public function store(Request $request): RedirectResponse
    {
        $data = $request->validate($this->aturan(), $this->pesan());

        $data['stok_saat_ini'] = 0;

        Produk::create($data);

        return back()->with('status', 'Produk berhasil ditambahkan.');
    }

    public function update(Request $request, Produk $produk): RedirectResponse
    {
        $data = $request->validate($this->aturan($produk), $this->pesan());

        $produk->update($data);

        return back()->with('status', 'Produk berhasil diperbarui.');
    }

    public function destroy(Produk $produk): RedirectResponse
    {
        if (
            $produk->detailPenerimaan()->exists()
            || $produk->detailPengeluaran()->exists()
            || $produk->riwayatStok()->exists()
        ) {
            return back()->withErrors([
                'hapus' => 'Produk sudah punya riwayat transaksi, jadi tidak bisa dihapus. Nonaktifkan saja produknya.',
            ]);
        }

        $produk->delete();

        return back()->with('status', 'Produk berhasil dihapus.');
    }

    private function aturan(?Produk $produk = null): array
    {
        return [
            'id_kategori' => ['required', 'exists:kategori_produk,id_kategori'],
            'kode_produk' => [
                'required',
                'string',
                'max:255',
                Rule::unique('produk', 'kode_produk')
                    ->ignore($produk?->id_produk, 'id_produk'),
            ],
            'nama_produk' => ['required', 'string', 'max:255'],
            'merek' => ['required', 'string', 'max:255'],
            'satuan' => ['required', 'string', 'max:255'],
            'harga_beli' => ['required', 'numeric', 'min:0'],
            'stok_minimum' => ['required', 'integer', 'min:0'],
            'status_produk' => ['required', 'boolean'],
        ];
    }

    private function pesan(): array
    {
        return [
            'id_kategori.required' => 'Kategori wajib dipilih.',
            'kode_produk.required' => 'Kode produk wajib diisi.',
            'kode_produk.unique' => 'Kode produk sudah dipakai.',
            'nama_produk.required' => 'Nama produk wajib diisi.',
            'merek.required' => 'Merek wajib diisi.',
            'satuan.required' => 'Satuan wajib diisi.',
            'harga_beli.required' => 'Harga beli wajib diisi.',
            'harga_beli.numeric' => 'Harga beli harus berupa angka.',
            'stok_minimum.required' => 'Stok minimum wajib diisi.',
            'stok_minimum.integer' => 'Stok minimum harus berupa angka bulat.',
        ];
    }
}