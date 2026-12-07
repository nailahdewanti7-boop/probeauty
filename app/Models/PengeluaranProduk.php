<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Relations\HasMany;

class PengeluaranProduk extends Model
{
    protected $table = 'pengeluaran_produk';

    protected $primaryKey = 'id_pengeluaran';

    protected $fillable = [
        'id_user',
        'nomor_pengeluaran',
        'tanggal_pengeluaran',
        'alasan_pengeluaran',
        'keterangan',
    ];

    protected $casts = [
        'tanggal_pengeluaran' => 'datetime',
    ];

    public function user(): BelongsTo
    {
        return $this->belongsTo(User::class, 'id_user', 'id');
    }

    public function detail(): HasMany
    {
        return $this->hasMany(DetailPengeluaran::class, 'id_pengeluaran', 'id_pengeluaran');
    }
}