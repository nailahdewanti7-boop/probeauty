<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Relations\HasMany;

class PenerimaanProduk extends Model
{
    protected $table = 'penerimaan_produk';

    protected $primaryKey = 'id_penerimaan';

    protected $fillable = [
        'id_user',
        'nomor_penerimaan',
        'tanggal_penerimaan',
        'keterangan',
    ];

    protected $casts = [
        'tanggal_penerimaan' => 'datetime',
    ];

    public function user(): BelongsTo
    {
        return $this->belongsTo(User::class, 'id_user', 'id');
    }

    public function detail(): HasMany
    {
        return $this->hasMany(DetailPenerimaan::class, 'id_penerimaan', 'id_penerimaan');
    }
}