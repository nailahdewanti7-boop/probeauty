<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('riwayat_stok', function (Blueprint $table) {
            $table->id('id_riwayat');
            $table->foreignId('id_produk')
                ->constrained('produk', 'id_produk')
                ->restrictOnDelete();
            $table->foreignId('id_user')
                ->constrained('users')
                ->restrictOnDelete();
            $table->dateTime('tanggal_perubahan');
            $table->enum('jenis_perubahan', ['masuk', 'keluar']);
            $table->integer('jumlah_perubahan');
            $table->integer('stok_sebelum');
            $table->integer('stok_sesudah');
            $table->text('keterangan')->nullable();
            $table->timestamps();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('riwayat_stok');
    }
};