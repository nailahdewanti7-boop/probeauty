<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\DetailPenerimaan;
use App\Models\PenerimaanProduk;
use App\Models\Produk;
use App\Models\RiwayatStok;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Carbon;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Str;
use Inertia\Inertia;
use Inertia\Response;

class PenerimaanProdukController extends Controller
{
    public function index(): Response
    {
        return Inertia::render('admin/penerimaan/index', [
            'penerimaan' => PenerimaanProduk::with([
                'user:id,name',
                'detail.produk:id_produk,nama_produk,satuan',
            ])
                ->orderByDesc('tanggal_penerimaan')
                ->orderByDesc('id_penerimaan')
                ->limit(50)
                ->get(),
            'produk' => Produk::where('status_produk', true)
                ->orderBy('nama_produk')
                ->get(['id_produk', 'kode_produk', 'nama_produk', 'satuan']),
        ]);
    }

    public function store(Request $request): RedirectResponse
    {
        $data = $request->validate([
            'tanggal_penerimaan' => ['required', 'date'],
            'keterangan' => ['nullable', 'string'],
            'item' => ['required', 'array', 'min:1'],
            'item.*.id_produk' => ['required', 'distinct', 'exists:produk,id_produk'],
            'item.*.jumlah_masuk' => ['required', 'integer', 'min:1'],
            'item.*.catatan' => ['nullable', 'string'],
        ], [
            'tanggal_penerimaan.required' => 'Tanggal penerimaan wajib diisi.',
            'item.required' => 'Tambahkan minimal satu produk.',
            'item.min' => 'Tambahkan minimal satu produk.',
            'item.*.id_produk.required' => 'Produk wajib dipilih.',
            'item.*.id_produk.distinct' => 'Produk yang sama tidak boleh dipilih dua kali.',
            'item.*.jumlah_masuk.required' => 'Jumlah wajib diisi.',
            'item.*.jumlah_masuk.integer' => 'Jumlah harus berupa angka bulat.',
            'item.*.jumlah_masuk.min' => 'Jumlah minimal 1.',
        ]);

        $tanggal = Carbon::parse($data['tanggal_penerimaan']);

        DB::transaction(function () use ($data, $request, $tanggal) {
            $penerimaan = PenerimaanProduk::create([
                'id_user' => $request->user()->id,
                'nomor_penerimaan' => 'TEMP-'.Str::uuid(),
                'tanggal_penerimaan' => $tanggal,
                'keterangan' => $data['keterangan'] ?? null,
            ]);

            $nomor = 'PNM-'.$tanggal->format('Ymd').'-'
                .str_pad((string) $penerimaan->id_penerimaan, 4, '0', STR_PAD_LEFT);

            $penerimaan->update(['nomor_penerimaan' => $nomor]);

            foreach ($data['item'] as $item) {
                $produk = Produk::where('id_produk', $item['id_produk'])
                    ->lockForUpdate()
                    ->firstOrFail();

                $stokSebelum = $produk->stok_saat_ini;
                $stokSesudah = $stokSebelum + (int) $item['jumlah_masuk'];

                DetailPenerimaan::create([
                    'id_penerimaan' => $penerimaan->id_penerimaan,
                    'id_produk' => $produk->id_produk,
                    'jumlah_masuk' => $item['jumlah_masuk'],
                    'catatan' => $item['catatan'] ?? null,
                ]);

                $produk->update(['stok_saat_ini' => $stokSesudah]);

                RiwayatStok::create([
                    'id_produk' => $produk->id_produk,
                    'id_user' => $request->user()->id,
                    'tanggal_perubahan' => $tanggal,
                    'jenis_perubahan' => 'masuk',
                    'jumlah_perubahan' => $item['jumlah_masuk'],
                    'stok_sebelum' => $stokSebelum,
                    'stok_sesudah' => $stokSesudah,
                    'keterangan' => 'Penerimaan '.$nomor,
                ]);
            }
        });

        return back()->with('status', 'Penerimaan produk berhasil dicatat.');
    }
}