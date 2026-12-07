<?php

namespace Database\Seeders;

use App\Models\KategoriProduk;
use App\Models\Produk;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Schema;

/**
 * PERHATIAN: seeder ini MENGHAPUS semua data kategori, produk,
 * penerimaan, pengeluaran, dan riwayat stok, lalu mengisi 5 produk contoh.
 * Akun pengguna tidak dihapus.
 */
class ContohDataSeeder extends Seeder
{
    public function run(): void
    {
        Schema::disableForeignKeyConstraints();

        foreach ([
            'riwayat_stok',
            'detail_penerimaan',
            'detail_pengeluaran',
            'penerimaan_produk',
            'pengeluaran_produk',
            'produk',
            'kategori_produk',
        ] as $tabel) {
            DB::table($tabel)->truncate();
        }

        Schema::enableForeignKeyConstraints();

        $data = [
            'Serum' => ['SRM-001', 'Serum Vitamin C', 'Pro Beauty', 'pcs', 65000, 5],
            'Toner' => ['TNR-001', 'Toner Hydrating', 'Pro Beauty', 'pcs', 45000, 6],
            'Pelembap' => ['PLM-001', 'Moisturizer Gel', 'Pro Beauty', 'pcs', 52000, 5],
            'Tabir Surya' => ['SNS-001', 'Sunscreen SPF 50', 'Pro Beauty', 'pcs', 60000, 8],
            'Pembersih Wajah' => ['CLS-001', 'Face Wash Gentle', 'Pro Beauty', 'pcs', 35000, 10],
        ];

        foreach ($data as $namaKategori => [$kode, $nama, $merek, $satuan, $harga, $minimum]) {
            $kategori = KategoriProduk::create(['nama_kategori' => $namaKategori]);

            Produk::create([
                'id_kategori' => $kategori->id_kategori,
                'kode_produk' => $kode,
                'nama_produk' => $nama,
                'merek' => $merek,
                'satuan' => $satuan,
                'harga_beli' => $harga,
                'stok_saat_ini' => 0,
                'stok_minimum' => $minimum,
                'status_produk' => true,
            ]);
        }
    }
}