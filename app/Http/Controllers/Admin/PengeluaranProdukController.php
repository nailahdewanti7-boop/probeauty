<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\DetailPengeluaran;
use App\Models\PengeluaranProduk;
use App\Models\Produk;
use App\Models\RiwayatStok;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Carbon;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Str;
use Illuminate\Validation\Rule;
use Illuminate\Validation\ValidationException;
use Inertia\Inertia;
use Inertia\Response;

class PengeluaranProdukController extends Controller
{
    private const ALASAN = ['Terjual', 'Rusak', 'Kedaluwarsa', 'Hilang', 'Lainnya'];

    public function index(): Response
    {
        return Inertia::render('admin/pengeluaran/index', [
            'pengeluaran' => PengeluaranProduk::with([
                'user:id,name',
                'detail.produk:id_produk,nama_produk,satuan',
            ])
                ->orderByDesc('tanggal_pengeluaran')
                ->orderByDesc('id_pengeluaran')
                ->limit(50)
                ->get(),
            'produk' => Produk::where('status_produk', true)
                ->orderBy('nama_produk')
                ->get(['id_produk', 'kode_produk', 'nama_produk', 'satuan', 'stok_saat_ini']),
            'alasan' => self::ALASAN,
        ]);
    }

    public function store(Request $request): RedirectResponse
    {
        $data = $request->validate([
            'tanggal_pengeluaran' => ['required', 'date'],
            'alasan_pengeluaran' => ['required', Rule::in(self::ALASAN)],
            'keterangan' => ['nullable', 'string'],
            'item' => ['required', 'array', 'min:1'],
            'item.*.id_produk' => ['required', 'distinct', 'exists:produk,id_produk'],
            'item.*.jumlah_keluar' => ['required', 'integer', 'min:1'],
            'item.*.catatan' => ['nullable', 'string'],
        ], [
            'tanggal_pengeluaran.required' => 'Tanggal pengeluaran wajib diisi.',
            'alasan_pengeluaran.required' => 'Alasan pengeluaran wajib dipilih.',
            'alasan_pengeluaran.in' => 'Alasan pengeluaran tidak valid.',
            'item.required' => 'Tambahkan minimal satu produk.',
            'item.min' => 'Tambahkan minimal satu produk.',
            'item.*.id_produk.required' => 'Produk wajib dipilih.',
            'item.*.id_produk.distinct' => 'Produk yang sama tidak boleh dipilih dua kali.',
            'item.*.jumlah_keluar.required' => 'Jumlah wajib diisi.',
            'item.*.jumlah_keluar.integer' => 'Jumlah harus berupa angka bulat.',
            'item.*.jumlah_keluar.min' => 'Jumlah minimal 1.',
        ]);

        $tanggal = Carbon::parse($data['tanggal_pengeluaran']);

        DB::transaction(function () use ($data, $request, $tanggal) {
            $pengeluaran = PengeluaranProduk::create([
                'id_user' => $request->user()->id,
                'nomor_pengeluaran' => 'TEMP-'.Str::uuid(),
                'tanggal_pengeluaran' => $tanggal,
                'alasan_pengeluaran' => $data['alasan_pengeluaran'],
                'keterangan' => $data['keterangan'] ?? null,
            ]);

            $nomor = 'PNG-'.$tanggal->format('Ymd').'-'
                .str_pad((string) $pengeluaran->id_pengeluaran, 4, '0', STR_PAD_LEFT);

            $pengeluaran->update(['nomor_pengeluaran' => $nomor]);

            foreach ($data['item'] as $i => $item) {
                // Kunci baris produk supaya dua transaksi tidak berebut stok yang sama
                $produk = Produk::where('id_produk', $item['id_produk'])
                    ->lockForUpdate()
                    ->firstOrFail();

                $jumlah = (int) $item['jumlah_keluar'];
                $stokSebelum = $produk->stok_saat_ini;

                if ($jumlah > $stokSebelum) {
                    // Melempar error di dalam transaksi membatalkan semua perubahan
                    throw ValidationException::withMessages([
                        "item.$i.jumlah_keluar" => "Stok {$produk->nama_produk} tidak cukup. Stok tersedia: {$stokSebelum} {$produk->satuan}.",
                    ]);
                }

                $stokSesudah = $stokSebelum - $jumlah;

                DetailPengeluaran::create([
                    'id_pengeluaran' => $pengeluaran->id_pengeluaran,
                    'id_produk' => $produk->id_produk,
                    'jumlah_keluar' => $jumlah,
                    'catatan' => $item['catatan'] ?? null,
                ]);

                $produk->update(['stok_saat_ini' => $stokSesudah]);

                RiwayatStok::create([
                    'id_produk' => $produk->id_produk,
                    'id_user' => $request->user()->id,
                    'tanggal_perubahan' => $tanggal,
                    'jenis_perubahan' => 'keluar',
                    'jumlah_perubahan' => $jumlah,
                    'stok_sebelum' => $stokSebelum,
                    'stok_sesudah' => $stokSesudah,
                    'keterangan' => 'Pengeluaran '.$nomor.' ('.$data['alasan_pengeluaran'].')',
                ]);
            }
        });

        return back()->with('status', 'Pengeluaran produk berhasil dicatat.');
    }
}