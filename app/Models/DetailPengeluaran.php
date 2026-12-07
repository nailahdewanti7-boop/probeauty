<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class DetailPengeluaran extends Model
{
    protected $table = 'detail_pengeluaran';

    protected $primaryKey = 'id_detail_pengeluaran';

    protected $fillable = [
        'id_pengeluaran',
        'id_produk',
        'jumlah_keluar',
        'catatan',
    ];

    public function pengeluaran(): BelongsTo
    {
        return $this->belongsTo(PengeluaranProduk::class, 'id_pengeluaran', 'id_pengeluaran');
    }

    public function produk(): BelongsTo
    {
        return $this->belongsTo(Produk::class, 'id_produk', 'id_produk');
    }
}