<?php

namespace App\Http\Controllers;

use App\Models\Produk;
use App\Models\RiwayatStok;
use Illuminate\Http\Request;
use Illuminate\Support\Carbon;
use Inertia\Inertia;
use Inertia\Response;

class LaporanPersediaanController extends Controller
{
    public function index(Request $request): Response
    {
        $request->validate([
            'dari' => ['nullable', 'date'],
            'sampai' => ['nullable', 'date', 'after_or_equal:dari'],
        ], [
            'dari.date' => 'Tanggal awal tidak valid.',
            'sampai.date' => 'Tanggal akhir tidak valid.',
            'sampai.after_or_equal' => 'Tanggal akhir tidak boleh sebelum tanggal awal.',
        ]);

        $dari = $request->input('dari') ?: now()->startOfMonth()->toDateString();
        $sampai = $request->input('sampai') ?: now()->toDateString();

        $awal = Carbon::parse($dari)->startOfDay();
        $akhir = Carbon::parse($sampai)->endOfDay();

        // Semua catatan sampai akhir periode, dikelompokkan per produk
        $riwayat = RiwayatStok::where('tanggal_perubahan', '<=', $akhir)
            ->orderBy('tanggal_perubahan')
            ->orderBy('id_riwayat')
            ->get()
            ->groupBy('id_produk');

        $baris = Produk::with('kategori:id_kategori,nama_kategori')
            ->orderBy('nama_produk')
            ->get()
            ->map(function (Produk $produk) use ($riwayat, $awal) {
                $catatan = $riwayat->get($produk->id_produk, collect());

                $sebelumPeriode = $catatan
                    ->filter(fn ($r) => $r->tanggal_perubahan < $awal)
                    ->last();
                $dalamPeriode = $catatan
                    ->filter(fn ($r) => $r->tanggal_perubahan >= $awal);

                return [
                    'id_produk' => $produk->id_produk,
                    'kode_produk' => $produk->kode_produk,
                    'nama_produk' => $produk->nama_produk,
                    'kategori' => $produk->kategori?->nama_kategori,
                    'satuan' => $produk->satuan,
                    'stok_awal' => $sebelumPeriode?->stok_sesudah ?? 0,
                    'masuk' => (int) $dalamPeriode
                        ->where('jenis_perubahan', 'masuk')
                        ->sum('jumlah_perubahan'),
                    'keluar' => (int) $dalamPeriode
                        ->where('jenis_perubahan', 'keluar')
                        ->sum('jumlah_perubahan'),
                    'stok_akhir' => $catatan->last()?->stok_sesudah ?? 0,
                ];
            })
            ->values();

        return Inertia::render('laporan-persediaan/index', [
            'baris' => $baris,
            'filter' => ['dari' => $dari, 'sampai' => $sampai],
        ]);
    }
}