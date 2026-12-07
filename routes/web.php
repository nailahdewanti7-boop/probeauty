<?php

use App\Http\Controllers\Admin\KategoriProdukController;
use App\Http\Controllers\Admin\PenerimaanProdukController;
use App\Http\Controllers\Admin\PengeluaranProdukController;
use App\Http\Controllers\DashboardController;
use App\Http\Controllers\LaporanPersediaanController;
use App\Http\Controllers\ProdukController;
use App\Http\Controllers\RiwayatStokController;
use Illuminate\Support\Facades\Route;

Route::redirect('/', '/login')->name('home');

// Semua pengguna yang sudah login (Admin dan Pemilik)
Route::middleware(['auth', 'verified'])->group(function () {
    Route::get('dashboard', DashboardController::class)->name('dashboard');
});

// Halaman yang boleh dilihat Admin dan Pemilik (hanya melihat data)
Route::middleware(['auth', 'verified', 'peran:admin,pemilik'])
    ->group(function () {
        Route::get('produk', [ProdukController::class, 'index'])->name('produk.index');
        Route::get('riwayat-stok', [RiwayatStokController::class, 'index'])->name('riwayat-stok.index');
        Route::get('laporan-persediaan', [LaporanPersediaanController::class, 'index'])->name('laporan-persediaan.index');
    });

// Halaman khusus Admin (mengelola data)
Route::middleware(['auth', 'verified', 'peran:admin'])
    ->prefix('admin')
    ->name('admin.')
    ->group(function () {
        Route::resource('kategori', KategoriProdukController::class)
            ->only(['index', 'store', 'update', 'destroy']);

        Route::resource('produk', ProdukController::class)
            ->only(['store', 'update', 'destroy']);

        Route::resource('penerimaan', PenerimaanProdukController::class)
            ->only(['index', 'store']);

        Route::resource('pengeluaran', PengeluaranProdukController::class)
            ->only(['index', 'store']);
    });

require __DIR__.'/settings.php';