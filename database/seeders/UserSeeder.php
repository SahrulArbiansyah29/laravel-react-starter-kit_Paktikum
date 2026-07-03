<?php

namespace Database\Seeders;

use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;

class UserSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        // 4.10 Membuat Admin Fix
    User::factory()->admin()->create([
        'name' => 'Admin Utama',
        'email' => 'admin@mail.com',
    ]);

    // 4.11 Membuat Manager Fix
    User::factory()->manager()->create([
        'name' => 'Manager Toko',
        'email' => 'manager@mail.com',
    ]);

    // 4.12 Membuat 20 User Biasa secara acak
    User::factory()->count(20)->create();
    }
}
