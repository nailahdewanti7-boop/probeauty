<?php

namespace App\Http\Controllers;

use App\Models\Produk;
use App\Models\RiwayatStok;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;

class RiwayatStokController extends Controller
{
    public function index(Request $request): Response
    {
        $idProduk = $request->input('id_produk', '');
        $jenis = $request->input('jenis', '');

        $riwayat = RiwayatStok::with([
            'produk:id_produk,kode_produk,nama_produk,satuan',
            'user:id,name',
        ])
            ->when($idProduk !== '', fn ($q) => $q->where('id_produk', $idProduk))
            ->when(
                in_array($jenis, ['masuk', 'keluar'], true),
                fn ($q) => $q->where('jenis_perubahan', $jenis),
            )
            ->orderByDesc('tanggal_perubahan')
            ->orderByDesc('id_riwayat')
            ->limit(100)
            ->get();

        return Inertia::render('riwayat-stok/index', [
            'riwayat' => $riwayat,
            'produk' => Produk::orderBy('nama_produk')
                ->get(['id_produk', 'kode_produk', 'nama_produk']),
            'filter' => [
                'id_produk' => (string) $idProduk,
                'jenis' => (string) $jenis,
            ],
        ]);
    }
}