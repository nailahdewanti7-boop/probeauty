<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Relations\HasMany;

class Produk extends Model
{
    protected $table = 'produk';

    protected $primaryKey = 'id_produk';

    protected $fillable = [
        'id_kategori',
        'kode_produk',
        'nama_produk',
        'merek',
        'satuan',
        'harga_beli',
        'stok_saat_ini',
        'stok_minimum',
        'status_produk',
    ];

    protected $casts = [
        'harga_beli' => 'decimal:2',
        'status_produk' => 'boolean',
    ];

    public function kategori(): BelongsTo
    {
        return $this->belongsTo(KategoriProduk::class, 'id_kategori', 'id_kategori');
    }

    public function detailPenerimaan(): HasMany
    {
        return $this->hasMany(DetailPenerimaan::class, 'id_produk', 'id_produk');
    }

    public function detailPengeluaran(): HasMany
    {
        return $this->hasMany(DetailPengeluaran::class, 'id_produk', 'id_produk');
    }

    public function riwayatStok(): HasMany
    {
        return $this->hasMany(RiwayatStok::class, 'id_produk', 'id_produk');
    }
}