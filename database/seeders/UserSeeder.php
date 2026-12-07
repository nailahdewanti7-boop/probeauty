<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Hash;

class UserSeeder extends Seeder
{
    public function run(): void
    {
        DB::table('users')->insert([
            [
                'name' => 'Pemilik Toko',
                'username' => 'pemilik',
                'email' => 'pemilik@probeuty.test',
                'email_verified_at' => now(),
                'password' => Hash::make('password123'),
                'role' => 'pemilik',
                'status_akun' => true,
                'created_at' => now(),
                'updated_at' => now(),
            ],
            [
                'name' => 'Admin Toko',
                'username' => 'admin',
                'email' => 'admin@probeuty.test',
                'email_verified_at' => now(),
                'password' => Hash::make('password123'),
                'role' => 'admin',
                'status_akun' => true,
                'created_at' => now(),
                'updated_at' => now(),
            ],
        ]);
    }
}