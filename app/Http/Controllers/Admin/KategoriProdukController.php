<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\KategoriProduk;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Validation\Rule;
use Inertia\Inertia;
use Inertia\Response;

class KategoriProdukController extends Controller
{
    public function index(): Response
    {
        return Inertia::render('admin/kategori/index', [
            'kategori' => KategoriProduk::withCount('produk')
                ->orderBy('nama_kategori')
                ->get(),
        ]);
    }

    public function store(Request $request): RedirectResponse
    {
        $data = $request->validate([
            'nama_kategori' => ['required', 'string', 'max:255', 'unique:kategori_produk,nama_kategori'],
            'deskripsi' => ['nullable', 'string'],
        ], [
            'nama_kategori.required' => 'Nama kategori wajib diisi.',
            'nama_kategori.unique' => 'Nama kategori sudah dipakai.',
        ]);

        KategoriProduk::create($data);

        return back()->with('status', 'Kategori berhasil ditambahkan.');
    }

    public function update(Request $request, KategoriProduk $kategori): RedirectResponse
    {
        $data = $request->validate([
            'nama_kategori' => [
                'required',
                'string',
                'max:255',
                Rule::unique('kategori_produk', 'nama_kategori')
                    ->ignore($kategori->id_kategori, 'id_kategori'),
            ],
            'deskripsi' => ['nullable', 'string'],
        ], [
            'nama_kategori.required' => 'Nama kategori wajib diisi.',
            'nama_kategori.unique' => 'Nama kategori sudah dipakai.',
        ]);

        $kategori->update($data);

        return back()->with('status', 'Kategori berhasil diperbarui.');
    }

    public function destroy(KategoriProduk $kategori): RedirectResponse
    {
        if ($kategori->produk()->exists()) {
            return back()->withErrors([
                'hapus' => 'Kategori masih dipakai oleh produk, jadi tidak bisa dihapus.',
            ]);
        }

        $kategori->delete();

        return back()->with('status', 'Kategori berhasil dihapus.');
    }
}