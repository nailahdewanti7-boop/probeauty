<?php

namespace Database\Seeders;

use App\Models\User;
use Illuminate\Database\Seeder;

class DatabaseSeeder extends Seeder
{
    public function run(): void
    {
        User::updateOrCreate(
            ['username' => 'admin'],
            [
                'name' => 'Administrator',
                'email' => 'admin@probeauty.com',
                'password' => 'password123',
                'role' => 'admin',
                'status_akun' => true,
                'email_verified_at' => now(),
            ]
        );
        $this->call(ContohDataSeeder::class);
    }
}