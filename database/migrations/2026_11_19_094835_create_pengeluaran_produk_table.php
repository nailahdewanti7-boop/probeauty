<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('pengeluaran_produk', function (Blueprint $table) {
            $table->id('id_pengeluaran');
            $table->foreignId('id_user')
                ->constrained('users')
                ->restrictOnDelete();
            $table->string('nomor_pengeluaran')->unique();
            $table->dateTime('tanggal_pengeluaran');
            $table->string('alasan_pengeluaran');
            $table->text('keterangan')->nullable();
            $table->timestamps();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('pengeluaran_produk');
    }
};