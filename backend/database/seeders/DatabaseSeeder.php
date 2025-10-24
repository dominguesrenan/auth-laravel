<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\DB;

class DatabaseSeeder extends Seeder
{
    /**
     * Seed the application's database.
     *
     * @return void
     */
    public function run(): void
    {
        $this->call([
            RolePermissionSeeder::class,
            UserSeeder::class,
            RateLimitSeeder::class,
        ]);
    }

    /**
     * Execute o seeder apenas uma vez.
     *
     * @param string $seeder
     * @return void
     */
    protected function runSeederOnce($seeder)
    {
        // Verifica se o seeder já foi executado
        $seederExists = DB::table('seeders_log')->where('seeder', $seeder)->exists();

        // Se o seeder não foi executado, o chama e registra no log
        if (!$seederExists) {
            try {
                $this->call($seeder);
                DB::table('seeders_log')->insert([
                    'seeder' => $seeder,
                    'created_at' => now(),
                    'updated_at' => now(),
                ]);
            } catch (\Exception $e) {
                // Se ocorrer um erro, exibe a mensagem e continua a execução
                $this->command->info("Seeder {$seeder} já foi executado ou ocorreu um erro: " . $e->getMessage());
            }
        } else {
            $this->command->info("Seeder {$seeder} já foi executado anteriormente, ignorando...");
        }
    }
}
