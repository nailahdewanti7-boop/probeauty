<?php

namespace Database\Seeders;

use App\Models\User;
use Illuminate\Database\Seeder;

class PemilikSeeder extends Seeder
{
    public function run(): void
    {
        User::updateOrCreate(
            ['username' => 'pemilik'],
            [
                'name' => 'Pemilik Toko',
                'email' => 'pemilik@probeuty.test',
                'password' => 'password123',
                'role' => 'pemilik',
                'status_akun' => true,
                'email_verified_at' => now(),
            ]
        );
    }
}