<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use App\Models\Role;
use App\Models\Permission;

class RolePermissionSeeder extends Seeder
{
    public function run(): void
    {
        // Create permissions
        $permissions = [
            // Menu
            'view_dashboard' => 'Pode visualizar o Dashboard - Visão Geral',
            'view_analytics' => 'Pode visualizar o Analytics',
            'view_users' => 'Pode visualizar os Gestão Usuários',
            'view_active_users' => 'Pode visualizar os Usuários Ativos',
            'view_rate_limits' => 'Pode visualizar os Limites de Taxa',
            'view_docs' => 'Pode visualizar o Documentação',
            'view_user_guide' => 'Pode visualizar o Guia do Usuário',
            'view_api_docs' => 'Pode visualizar o API Docs',
            'view_settings' => 'Pode visualizar as Configurações',
            'view_support' => 'Pode visualizar as Suporte',

            'create_users' => 'Pode criar usuários',
            'edit_users' => 'Pode editar usuários',
            'delete_users' => 'Pode deletar usuários',
            'manage_rate_limits' => 'Pode gerenciar os limites de requisição',
        ];

        foreach ($permissions as $name => $description) {
            Permission::create([
                'name' => $name,
                'description' => $description,
            ]);
        }

        // Create roles
        $roles = [
            'admin' => [
                'description' => 'Administrador com acesso total',
                'permissions' => array_keys($permissions),
            ],
            'manager' => [
                'description' => 'Gerente com acesso limitado',
                'permissions' => [
                    'view_dashboard',
                    'view_users',
                    'view_rate_limits',
                    'manage_rate_limits',
                    'create_users',
                    'edit_users',
                    'delete_users',
                ],
            ],
            'user' => [
                'description' => 'Usuário com acesso básico',
                'permissions' => [
                    'view_dashboard',
                    'view_users',
                    'view_rate_limits',
                    'manage_rate_limits',
                    'create_users',
                    'edit_users',
                    'delete_users',
                ],
            ],
        ];

        foreach ($roles as $name => $data) {
            $role = Role::create([
                'name' => $name,
                'description' => $data['description'],
            ]);

            $role->permissions()->attach(
                Permission::whereIn('name', $data['permissions'])->pluck('id')
            );
        }
    }
}