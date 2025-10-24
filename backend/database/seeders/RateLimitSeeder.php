<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use App\Models\RateLimit;
use App\Models\User;
use Illuminate\Support\Facades\DB;

class RateLimitSeeder extends Seeder
{
    public function run(): void
    {
        // Limpar a tabela antes de inserir novos dados
        DB::table('rate_limits')->truncate();

        // Criar limites de taxa para admin
        $admin = User::where('email', 'admin@admin.com')->first();
        if ($admin) {
            RateLimit::create([
                'user_id' => $admin->id,
                'ip_address' => '172.18.0.1', // IP do Docker
                'endpoint' => '/rate-limits',
                'request_type' => 'frontend',
                'user_agent' => 'Navegador',
                'requests_count' => 0,
                'last_request_at' => now(),
                'max_requests' => 999999, // Sem limite para admin
                'time_window' => 60
            ]);

            // Limite para requisições curl do admin
            RateLimit::create([
                'user_id' => $admin->id,
                'ip_address' => '172.18.0.1',
                'endpoint' => '/api/rate-limits',
                'request_type' => 'curl',
                'user_agent' => 'curl/api',
                'requests_count' => 999999, // Sem limite para admin
                'last_request_at' => now(),
                'max_requests' => 0,
                'time_window' => 60
            ]);
        }

        // Criar limites de taxa para manager
        $manager = User::where('email', 'manager@admin.com')->first();
        if ($manager) {
            RateLimit::create([
                'user_id' => $manager->id,
                'ip_address' => '172.18.0.1',
                'endpoint' => '/rate-limits',
                'request_type' => 'frontend',
                'user_agent' => 'Navegador',
                'requests_count' => 0,
                'last_request_at' => now(),
                'max_requests' => 999999, // Sem limite para frontend
                'time_window' => 60
            ]);

            // Limite para requisições curl do manager
            RateLimit::create([
                'user_id' => $manager->id,
                'ip_address' => '172.18.0.1',
                'endpoint' => '/api/rate-limits',
                'request_type' => 'curl',
                'user_agent' => 'curl/api',
                'requests_count' => 1, // Limite para manager
                'last_request_at' => now(),
                'max_requests' => 0,
                'time_window' => 60
            ]);
        }

        // Criar limites de taxa para usuários normais
        $users = User::whereNotIn('email', ['admin@admin.com', 'manager@admin.com'])->get();
        foreach ($users as $user) {
            RateLimit::create([
                'user_id' => $user->id,
                'ip_address' => '172.18.0.1',
                'endpoint' => '/rate-limits',
                'request_type' => 'frontend',
                'user_agent' => 'Navegador',
                'requests_count' => 0,
                'last_request_at' => now(),
                'max_requests' => 999999, // Sem limite para frontend
                'time_window' => 60
            ]);

            // Limite para requisições curl de usuários normais
            RateLimit::create([
                'user_id' => $user->id,
                'ip_address' => '172.18.0.1',
                'endpoint' => '/api/rate-limits',
                'request_type' => 'curl',
                'user_agent' => 'curl/api',
                'requests_count' => 1, // Limite para user
                'last_request_at' => now(),
                'max_requests' => 0,
                'time_window' => 60
            ]);
        }
    }
} 