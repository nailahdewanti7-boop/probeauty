<?php

namespace App\Http\Controllers;

use App\Models\PenerimaanProduk;
use App\Models\PengeluaranProduk;
use App\Models\Produk;
use Inertia\Inertia;
use Inertia\Response;

class DashboardController extends Controller
{
    public function __invoke(): Response
    {
        $aktif = Produk::where('status_produk', true);

        $menipis = Produk::with('kategori:id_kategori,nama_kategori')
            ->where('status_produk', true)
            ->whereColumn('stok_saat_ini', '<=', 'stok_minimum')
            ->orderBy('stok_saat_ini')
            ->get([
                'id_produk', 'id_kategori', 'kode_produk', 'nama_produk',
                'satuan', 'stok_saat_ini', 'stok_minimum',
            ]);

        return Inertia::render('dashboard', [
            'ringkasan' => [
                'total_produk' => (clone $aktif)->count(),
                'total_stok' => (int) (clone $aktif)->sum('stok_saat_ini'),
                'jumlah_menipis' => $menipis->count(),
                'penerimaan_hari_ini' => PenerimaanProduk::whereDate('tanggal_penerimaan', today())->count(),
                'pengeluaran_hari_ini' => PengeluaranProduk::whereDate('tanggal_pengeluaran', today())->count(),
            ],
            'menipis' => $menipis,
        ]);
    }
}