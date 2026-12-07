<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('penerimaan_produk', function (Blueprint $table) {
            $table->id('id_penerimaan');
            $table->foreignId('id_user')
                ->constrained('users')
                ->restrictOnDelete();
            $table->string('nomor_penerimaan')->unique();
            $table->dateTime('tanggal_penerimaan');
            $table->text('keterangan')->nullable();
            $table->timestamps();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('penerimaan_produk');
    }
};