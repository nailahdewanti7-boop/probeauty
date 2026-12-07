<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class DetailPenerimaan extends Model
{
    protected $table = 'detail_penerimaan';

    protected $primaryKey = 'id_detail_penerimaan';

    protected $fillable = [
        'id_penerimaan',
        'id_produk',
        'jumlah_masuk',
        'catatan',
    ];

    public function penerimaan(): BelongsTo
    {
        return $this->belongsTo(PenerimaanProduk::class, 'id_penerimaan', 'id_penerimaan');
    }

    public function produk(): BelongsTo
    {
        return $this->belongsTo(Produk::class, 'id_produk', 'id_produk');
    }
}