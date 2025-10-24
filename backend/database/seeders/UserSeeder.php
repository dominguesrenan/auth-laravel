<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use App\Models\User;
use App\Models\Role;
use Illuminate\Support\Facades\Hash;

class UserSeeder extends Seeder
{
    public function run()
    {
        // Criar roles
        $adminRole = Role::where('name', 'admin')->first();
        $managerRole = Role::where('name', 'manager')->first();
        $userRole = Role::where('name', 'user')->first();

        // Criar admin
        $admin = User::create([
            'name' => 'Admin User',
            'email' => 'admin@admin.com',
            'password' => Hash::make('admin123'),
        ]);
        $admin->roles()->attach($adminRole->id);

        // Criar manager
        $manager = User::create([
            'name' => 'Manager User',
            'email' => 'manager@admin.com',
            'password' => Hash::make('manager123'),
            'manager_id' => $admin->id // Manager reporta ao admin
        ]);
        $manager->roles()->attach($managerRole->id);

        // Criar um usuário sem manager (opcional)
        $user3 = User::create([
            'name' => 'Regular User',
            'email' => 'user@admin.com',
            'password' => Hash::make('user123'),
            'manager_id' =>  $admin->id // Usuário sem manager
        ]);
        $user3->roles()->attach($userRole->id);
    }
}
